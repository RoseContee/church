<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Setting;
use App\Models\Song;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\View;

class SongsController extends Controller
{
    public function __construct() {
        View::share('menu', 'Songs');
    }

    public function index() {
        $songs = Song::with(['book'])
            ->has('book')
            ->orderBy('book_id')
            ->get();
        return view('admin.songs.index', [
            'songs' => $songs,
        ]);
    }

    public function download() {
        $songs = Song::with(['book'])
            ->has('book')
            ->orderBy('book_id')
            ->get();
        $callback = function() use($songs) {
            $file = fopen('php://output', 'w');
            fputcsv($file, [
                'Book', 'Chapter', 'Section', 'Lesson', 'Title', 'Link',
            ]);
            foreach ($songs as $song) {
                fputcsv($file, [
                    $song['book']['title'],
                    $song['chapter'],
                    $song['section'],
                    $song['lesson'],
                    $song['title'],
                    $song['link'],
                ]);
            }
            fclose($file);
        };
        $date = date('Y-m-d');
        $fileName = "songs-$date.csv";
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
            'url'        => route('admin.songs.upload'),
            'cancel_url' => route('admin.songs.index'),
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
                } else if (filter_var($row[5], FILTER_VALIDATE_URL) === false) {
                    $link_error = true; break;
                }
                $book_id = $books[$row[0]]; $chapter = $row[1] ?: null; $section = $row[2] ?: null;
                $lesson = $row[3]; $title = $row[4]; $link = $row[5];
                $song = Song::where('book_id', $book_id)
                    ->where('chapter', $chapter)
                    ->where('section', $section)
                    ->where('lesson', $lesson)
                    ->first();
                if ($song) {
                    $song['title'] = $title;
                    $song['link']  = $link;
                    $song->save();
                } else {
                    $song = Song::create([
                        'book_id'   => $book_id,
                        'chapter'   => $chapter,
                        'section'   => $section,
                        'lesson'    => $lesson,
                        'title'     => $title,
                        'link'      => $link,
                    ]);
                }
                $ids[] = $song['id'];
                $song = DB::connection('sqlite')->table('songs')
                    ->where('book_id', $book_id)
                    ->where('chapter', $chapter)
                    ->where('section', $section)
                    ->where('lesson', $lesson)
                    ->first();
                if ($song) {
                    $song->title = $title;
                    $song->link  = $link;
                    $song->save();
                    $song_id = $song->id;
                } else {
                    $song_id = DB::connection('sqlite')->table('songs')
                        ->insertGetId([
                            'book_id'   => $book_id,
                            'chapter'   => $chapter,
                            'section'   => $section,
                            'lesson'    => $lesson,
                            'title'     => $title,
                            'link'      => $link,
                        ]);
                }
                $ids_sqlite[] = $song_id;
            }
            fclose($csv_file);
            if ($error || $book_error || $title_error || $link_error) {
                DB::rollBack();
                if ($error) $message = 'Invalid csv file format.';
                else if ($book_error) $message = 'Incorrect book title. Please check all book titles to see if they exist in book list.';
                else if ($title_error) $message = 'Incorrect lesson or song title.';
                else $message = 'Invalid song link.';
                return back()->with('error_message', $message);
            }
            Song::whereNotIn('id', $ids)->delete();
            DB::connection('sqlite')->table('songs')
                ->whereNotIn('id', $ids_sqlite)
                ->delete();
            Setting::saveSetting('songs_update', date('Y-m-d H:i:s'));
            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error_message', 'Something went wrong.');
        }
        return redirect()->route('admin.songs.index')->with('success_message', 'Songs has been updated!');
    }

    public function create() {
        $books = Book::get(['id', 'title']);
        return view('admin.songs.add', [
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
        $song               = new Song();
        $song['book_id'] = $request['book'];
        $song['chapter'] = $request['chapter'];
        $song['section'] = $request['section'];
        $song['lesson']  = $request['lesson'];
        $song['title']   = $request['title'];
        $song['link']    = $request['link'];
        $song->save();
        DB::connection('sqlite')->table('songs')
            ->insert([
                'book_id' => $request['book'],
                'chapter' => $request['chapter'],
                'section' => $request['section'],
                'lesson'  => $request['lesson'],
                'title'   => $request['title'],
                'link'    => $request['link'],
            ]);
        Setting::saveSetting('songs_update', date('Y-m-d H:i:s'));
        return redirect()->route('admin.songs.index')->with('success_message', 'Successfully added!');
    }

    public function edit($id) {
        $song = Song::find($id);
        if (!$song) {
            return back()->with('error_message', 'Cannot find song information.');
        }
        return view('admin.songs.add', [
            'song' => $song,
        ]);
    }

    public function update(Request $request, $id) {
        $song = Song::find($id);
        if (!$song) {
            return back()->with('error_message', 'Cannot find song information.');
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
        if ($song['chapter'] != $request['chapter']
            || $song['section'] != $request['section']
            || $song['lesson'] != $request['lesson']
            || $song['title'] != $request['title']
            || $song['link'] != $request['link']
        ) {
            $song['chapter']    = $request['chapter'];
            $song['section']    = $request['section'];
            $song['lesson']     = $request['lesson'];
            $song['title']      = $request['title'];
            $song['link']       = $request['link'];
            $song->save();
            DB::connection('sqlite')->table('songs')
                ->where('id', $id)
                ->update([
                    'chapter' => $request['chapter'],
                    'section' => $request['section'],
                    'lesson'  => $request['lesson'],
                    'title'   => $request['title'],
                    'link'    => $request['link'],
                ]);
            Setting::saveSetting('songs_update', date('Y-m-d H:i:s'));
        }
        return back()->with('success_message', 'Successfully updated!');
    }

    public function destroy($id) {
        $song = Song::find($id);
        if (!$song) {
            return back()->with('error_message', 'Cannot find song information.');
        }
        $song->delete();
        DB::connection('sqlite')->table('songs')
            ->where('id', $id)
            ->delete();
        return back()->with('info_message', 'Successfully deleted!');
    }
}
