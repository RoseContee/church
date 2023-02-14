<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Setting;
use App\Models\Video;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\View;

class VideosController extends Controller
{
    public function __construct() {
        View::share('menu', 'Videos');
    }

    public function index() {
        $videos = Video::with(['book'])
            ->has('book')
            ->orderBy('book_id')
            ->get();
        return view('admin.videos.index', [
            'videos' => $videos,
        ]);
    }

    public function download() {
        $videos = Video::with(['book'])
            ->has('book')
            ->orderBy('book_id')
            ->get();
        $callback = function() use($videos) {
            $file = fopen('php://output', 'w');
            fputcsv($file, [
                'Book', 'Chapter', 'Section', 'Lesson', 'Title', 'Link',
            ]);
            foreach ($videos as $video) {
                fputcsv($file, [
                    $video['book']['title'],
                    $video['chapter'],
                    $video['section'],
                    $video['lesson'],
                    $video['title'],
                    $video['link'],
                ]);
            }
            fclose($file);
        };
        $date = date('Y-m-d');
        $fileName = "videos-$date.csv";
        return response()->stream($callback, 200, [
            'Content-type'        => 'text/csv',
            'Content-Disposition' => "attachment; filename=$fileName",
            'Pragma'              => 'no-cache',
            'Cache-Control'       => 'must-revalidate, post-check=0, pre-check=0',
            'Expires'             => '0'
        ]);
    }

    public function uploadForm() {
        return view('admin.upload-csv', [
            'url'        => route('admin.videos.upload'),
            'cancel_url' => route('admin.videos.index'),
        ]);
    }

    public function upload(Request $request) {
        $rule = [
            'csv' => ['required', 'file', 'mimetypes:text/plain'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->with('error_message', 'Make sure all validation rules.');
        }
        $books = Book::pluck('id', 'title');
        try {
            DB::beginTransaction();
            $ids = $ids_sqlite = [];
            $i = 0; $error = $book_error = $title_error = $link_error = false;
            $csv = $request->file('csv');
            $filepath = $csv->getRealPath();
            $csv_file = fopen($filepath, 'r');
            while (($row = fgetcsv($csv_file)) !== FALSE) {
                if (count($row) != 6) {
                    $error = true; break;
                }
                if ($i++ == 0
                    && !strcasecmp($row[0], 'Book')
                    && !strcasecmp($row[1], 'Chapter')
                    && !strcasecmp($row[2], 'Section')
                    && !strcasecmp($row[3], 'Lesson')
                    && !strcasecmp($row[4], 'Title')
                    && !strcasecmp($row[5], 'Link')
                ) continue;
                if (empty($books[$row[0]])) {
                    $book_error = true; break;
                } else if (!$row[3] || !$row[4]) {
                    $title_error = true; break;
                } else if (filter_var($row[5], FILTER_VALIDATE_URL) === false
                    || (stripos($row[5], 'youtube.com/watch?v=') !== false
                        && stripos($row[5], 'youtu.be/') !== false
                    )
                ) {
                    $link_error = true; break;
                }
                $book_id = $books[$row[0]]; $chapter = $row[1] ?: null; $section = $row[2] ?: null;
                $lesson = $row[3]; $title = $row[4]; $link = $row[5];
                $video = Video::where('book_id', $book_id)
                    ->where('chapter', $chapter)
                    ->where('section', $section)
                    ->where('lesson', $lesson)
                    ->where('title', $title)
                    ->first();
                if ($video) {
                    $video['link']  = $link;
                    $video->save();
                } else {
                    $video = Video::create([
                        'book_id'   => $book_id,
                        'chapter'   => $chapter,
                        'section'   => $section,
                        'lesson'    => $lesson,
                        'title'     => $title,
                        'link'      => $link,
                    ]);
                }
                $ids[] = $video['id'];
                $video = DB::connection('sqlite')->table('videos')
                    ->where('book_id', $book_id)
                    ->where('chapter', $chapter)
                    ->where('section', $section)
                    ->where('lesson', $lesson)
                    ->where('title', $title)
                    ->first();
                if ($video) {
                    $video->link = $link;
                    $video->save();
                    $video_id = $video->id;
                } else {
                    $video_id = DB::connection('sqlite')->table('videos')
                        ->insertGetId([
                            'book_id'   => $book_id,
                            'chapter'   => $chapter,
                            'section'   => $section,
                            'lesson'    => $lesson,
                            'title'     => $title,
                            'link'      => $link,
                        ]);
                }
                $ids_sqlite[] = $video_id;
            }
            fclose($csv_file);
            if ($error || $book_error || $title_error || $link_error) {
                DB::rollBack();
                if ($error) $message = 'Invalid csv file format.';
                else if ($book_error) $message = 'Incorrect book title. Please check all book titles to see if they exist in book list.';
                else if ($title_error) $message = 'Incorrect lesson or video title.';
                else $message = 'Invalid video link. Please upload only the YouTube link.';
                return back()->with('error_message', $message);
            }
            Video::whereNotIn('id', $ids)->delete();
            DB::connection('sqlite')->table('videos')
                ->whereNotIn('id', $ids_sqlite)
                ->delete();
            Setting::saveSetting('videos_update', date('Y-m-d H:i:s'));
            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error_message', 'Something went wrong.');
        }
        return redirect()->route('admin.videos.index')->with('success_message', 'Videos has been updated!');
    }

    public function create() {
        $books = Book::get(['id', 'title']);
        return view('admin.videos.add', [
            'books' => $books,
        ]);
    }

    public function store(Request $request) {
        $rule = [
            'book'      => ['required', 'exists:books,id'],
            'chapter'   => ['nullable'],
            'section'   => ['nullable'],
            'lesson'    => ['required'],
            'title'     => ['required'],
            'link'      => ['required', 'url'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation rules.');
        }
        $link = $request['link'];
        if (stripos($link, 'youtube.com/watch?v=') !== false
            && stripos($link, 'youtu.be/') !== false
        ) {
            $validator->errors()->add('link', 'Invalid video link. Please upload only the YouTube link.');
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation rules.');
        }
        $video              = new Video();
        $video['book_id']   = $request['book'];
        $video['chapter']   = $request['chapter'];
        $video['section']   = $request['section'];
        $video['lesson']    = $request['lesson'];
        $video['title']     = $request['title'];
        $video['link']      = $link;
        $video->save();
        DB::connection('sqlite')->table('videos')
            ->insert([
                'book_id' => $request['book'],
                'chapter' => $request['chapter'],
                'section' => $request['section'],
                'lesson'  => $request['lesson'],
                'title'   => $request['title'],
                'link'    => $link,
            ]);
        Setting::saveSetting('videos_update', date('Y-m-d H:i:s'));
        return redirect()->route('admin.videos.index')->with('success_message', 'Successfully added!');
    }

    public function edit($id) {
        $video = Video::find($id);
        if (!$video) {
            return back()->with('error_message', 'Cannot find video information.');
        }
        return view('admin.videos.add', [
            'video' => $video,
        ]);
    }

    public function update(Request $request, $id) {
        $video = Video::find($id);
        if (!$video) {
            return back()->with('error_message', 'Cannot find video information.');
        }
        $rule = [
            'chapter'   => ['nullable'],
            'section'   => ['nullable'],
            'lesson'    => ['required'],
            'title'     => ['required'],
            'link'      => ['required', 'url'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation rules.');
        }
        $link = $request['link'];
        if (stripos($link, 'youtube.com/watch?v=') !== false
            && stripos($link, 'youtu.be/') !== false
        ) {
            $validator->errors()->add('link', 'Invalid video link. Please upload only the YouTube link.');
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation rules.');
        }
        if ($video['chapter'] != $request['chapter']
            || $video['section'] != $request['section']
            || $video['lesson'] != $request['lesson']
            || $video['title'] != $request['title']
            || $video['link'] != $link
        ) {
            $video['chapter'] = $request['chapter'];
            $video['section'] = $request['section'];
            $video['lesson'] = $request['lesson'];
            $video['title'] = $request['title'];
            $video['link'] = $link;
            $video->save();
            DB::connection('sqlite')->table('videos')
                ->where('id', $id)
                ->update([
                    'chapter' => $request['chapter'],
                    'section' => $request['section'],
                    'lesson'  => $request['lesson'],
                    'title'   => $request['title'],
                    'link'    => $link,
                ]);
            Setting::saveSetting('videos_update', date('Y-m-d H:i:s'));
        }
        return back()->with('success_message', 'Successfully updated!');
    }

    public function destroy($id) {
        $video = Video::find($id);
        if (!$video) {
            return back()->with('error_message', 'Cannot find video information.');
        }
        $video->delete();
        DB::connection('sqlite')->table('videos')
            ->where('id', $id)
            ->delete();
        return back()->with('info_message', 'Successfully deleted!');
    }
}
