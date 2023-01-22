<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Coloring;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\View;

class ColoringController extends Controller
{
    public function __construct() {
        View::share('menu', 'Coloring');
    }

    public function index() {
        $colorings = Coloring::with(['book'])
            ->has('book')
            ->orderBy('book_id')
            ->orderBy('page')
            ->get();
        return view('admin.coloring.index', [
            'colorings' => $colorings,
        ]);
    }

    public function download() {
        $colorings = Coloring::with(['book'])
            ->has('book')
            ->orderBy('book_id')
            ->orderBy('page')
            ->get();
        $callback = function() use($colorings) {
            $file = fopen('php://output', 'w');
            fputcsv($file, [
                'Book', 'Chapter', 'Section', 'Lesson', 'Page', 'PDF Page',
            ]);
            foreach ($colorings as $coloring) {
                fputcsv($file, [
                    $coloring['book']['title'],
                    $coloring['chapter'],
                    $coloring['section'],
                    $coloring['lesson'],
                    $coloring['page'],
                    $coloring['real_page'],
                ]);
            }
            fclose($file);
        };
        $date = date('Y-m-d');
        $fileName = "coloring-$date.csv";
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
            'url'        => route('admin.coloring.upload'),
            'cancel_url' => route('admin.coloring.index'),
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
            $i = 0; $error = $book_error = $title_error = false;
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
                    && !strcasecmp($row[4], 'Page')
                    && !strcasecmp($row[5], 'PDF Page')
                ) continue;
                if (empty($books[$row[0]])) {
                    $book_error = true; break;
                } else if (!$row[3] || is_int($row[4])) {
                    $title_error = true; break;
                }
                $book_id = $books[$row[0]]; $chapter = $row[1] ?: null; $section = $row[2] ?: null;
                $lesson = $row[3]; $page = $row[4]; $real_page = $row[5];
                $coloring = Coloring::where('book_id', $book_id)
                    ->where('chapter', $chapter)
                    ->where('section', $section)
                    ->where('lesson', $lesson)
                    ->where('page', $page)
                    ->first();
                if ($coloring) {
                    $coloring['real_page'] = $real_page;
                    $coloring->save();
                } else {
                    $coloring = Coloring::create([
                        'book_id'   => $book_id,
                        'chapter'   => $chapter,
                        'section'   => $section,
                        'lesson'    => $lesson,
                        'page'      => $page,
                        'real_page' => $real_page,
                    ]);
                }
                $ids[] = $coloring['id'];
                $coloring = DB::connection('sqlite')->table('colorings')
                    ->where('book_id', $book_id)
                    ->where('chapter', $chapter)
                    ->where('section', $section)
                    ->where('lesson', $lesson)
                    ->where('page', $page)
                    ->first();
                if ($coloring) {
                    $coloring->real_page = $real_page;
                    $coloring->save();
                    $coloring_id = $coloring->id;
                } else {
                    $coloring_id = DB::connection('sqlite')->table('colorings')
                        ->insertGetId([
                            'book_id'   => $book_id,
                            'chapter'   => $chapter,
                            'section'   => $section,
                            'lesson'    => $lesson,
                            'page'      => $page,
                            'real_page' => $real_page,
                        ]);
                }
                $ids_sqlite[] = $coloring_id;
            }
            fclose($csv_file);
            if ($error || $book_error || $title_error) {
                DB::rollBack();
                if ($error) $message = 'Invalid csv file format.';
                else if ($title_error) $message = 'Incorrect lesson title or page number.';
                else $message = 'Incorrect book title. Please check all book titles to see if they exist in book list.';
                return back()->with('error_message', $message);
            }
            Coloring::whereNotIn('id', $ids)->delete();
            DB::connection('sqlite')->table('colorings')
                ->whereNotIn('id', $ids_sqlite)
                ->delete();
            Setting::saveSetting('coloring_update', date('Y-m-d H:i:s'));
            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error_message', 'Something went wrong.');
        }
        return redirect()->route('admin.coloring.index')->with('success_message', 'Colorings has been updated!');
    }

    public function create() {
        $books = Book::get(['id', 'title']);
        return view('admin.coloring.add', [
            'books' => $books,
        ]);
    }

    public function store(Request $request) {
        $rule = [
            'book'      => ['required', 'exists:books,id'],
            'chapter'   => ['nullable'],
            'section'   => ['nullable'],
            'lesson'    => ['required'],
            'page'      => ['required', 'integer'],
            'pdf_page'  => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation rules.');
        }
        $coloring               = new Coloring();
        $coloring['book_id']    = $request['book'];
        $coloring['chapter']    = $request['chapter'];
        $coloring['section']    = $request['section'];
        $coloring['lesson']     = $request['lesson'];
        $coloring['page']       = $request['page'];
        $coloring['real_page']  = $request['pdf_page'];
        $coloring->save();
        DB::connection('sqlite')->table('colorings')
            ->insert([
                'book_id'   => $request['book'],
                'chapter'   => $request['chapter'],
                'section'   => $request['section'],
                'lesson'    => $request['lesson'],
                'page'      => $request['page'],
                'real_page' => $request['pdf_page'],
            ]);
        Setting::saveSetting('coloring_update', date('Y-m-d H:i:s'));
        return redirect()->route('admin.coloring.index')->with('success_message', 'Successfully added!');
    }

    public function edit($id) {
        $coloring = Coloring::find($id);
        if (!$coloring) {
            return back()->with('error_message', 'Cannot find coloring information.');
        }
        return view('admin.coloring.add', [
            'coloring' => $coloring,
        ]);
    }

    public function update(Request $request, $id) {
        $coloring = Coloring::find($id);
        if (!$coloring) {
            return back()->with('error_message', 'Cannot find coloring information.');
        }
        $rule = [
            'chapter'   => ['nullable'],
            'section'   => ['nullable'],
            'lesson'    => ['required'],
            'page'      => ['required', 'integer'],
            'pdf_page'  => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation rules.');
        }
        if ($coloring['chapter'] != $request['chapter']
            || $coloring['section'] != $request['section']
            || $coloring['lesson'] != $request['lesson']
            || $coloring['page'] != $request['page']
            || $coloring['real_page'] != $request['pdf_page']
        ) {
            $coloring['chapter']    = $request['chapter'];
            $coloring['section']    = $request['section'];
            $coloring['lesson']     = $request['lesson'];
            $coloring['page']       = $request['page'];
            $coloring['real_page']  = $request['pdf_page'];
            $coloring->save();
            DB::connection('sqlite')->table('colorings')
                ->where('id', $id)
                ->update([
                    'chapter'   => $request['chapter'],
                    'section'   => $request['section'],
                    'lesson'    => $request['lesson'],
                    'page'      => $request['page'],
                    'real_page' => $request['pdf_page'],
                ]);
            Setting::saveSetting('coloring_update', date('Y-m-d H:i:s'));
        }
        return back()->with('success_message', 'Successfully updated!');
    }

    public function destroy($id) {
        $coloring = Coloring::find($id);
        if (!$coloring) {
            return back()->with('error_message', 'Cannot find coloring information.');
        }
        $coloring->delete();
        DB::connection('sqlite')->table('colorings')
            ->where('id', $id)
            ->delete();
        Setting::saveSetting('coloring_update', date('Y-m-d H:i:s'));
        return back()->with('info_message', 'Successfully deleted!');
    }
}
