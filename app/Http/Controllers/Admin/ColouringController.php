<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Colouring;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\View;

class ColouringController extends Controller
{
    public function __construct() {
        View::share('menu', 'Colouring');
    }

    public function index() {
        $colourings = Colouring::with(['book'])
            ->has('book')
            ->orderBy('book_id')
            ->orderBy('page')
            ->get();
        return view('admin.colouring.index', [
            'colourings' => $colourings,
        ]);
    }

    public function download() {
        $colourings = Colouring::with(['book'])
            ->has('book')
            ->orderBy('book_id')
            ->orderBy('page')
            ->get();
        $callback = function() use($colourings) {
            $file = fopen('php://output', 'w');
            fputcsv($file, [
                'Book', 'Chapter', 'Section', 'Lesson', 'Page', 'PDF Page',
            ]);
            foreach ($colourings as $colouring) {
                fputcsv($file, [
                    $colouring['book']['title'],
                    $colouring['chapter'],
                    $colouring['section'],
                    $colouring['lesson'],
                    $colouring['page'],
                    $colouring['real_page'],
                ]);
            }
            fclose($file);
        };
        $date = date('Y-m-d');
        $fileName = "colouring-$date.csv";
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
            'url'        => route('admin.colouring.upload'),
            'cancel_url' => route('admin.colouring.index'),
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
                $colouring = Colouring::where('book_id', $book_id)
                    ->where('chapter', $chapter)
                    ->where('section', $section)
                    ->where('lesson', $lesson)
                    ->where('page', $page)
                    ->first();
                if ($colouring) {
                    $colouring['real_page'] = $real_page;
                    $colouring->save();
                } else {
                    $colouring = Colouring::create([
                        'book_id'   => $book_id,
                        'chapter'   => $chapter,
                        'section'   => $section,
                        'lesson'    => $lesson,
                        'page'      => $page,
                        'real_page' => $real_page,
                    ]);
                }
                $ids[] = $colouring['id'];
                $colouring = DB::connection('sqlite')->table('colourings')
                    ->where('book_id', $book_id)
                    ->where('chapter', $chapter)
                    ->where('section', $section)
                    ->where('lesson', $lesson)
                    ->where('page', $page)
                    ->first();
                if ($colouring) {
                    $colouring->real_page = $real_page;
                    $colouring->save();
                    $colouring_id = $colouring->id;
                } else {
                    $colouring_id = DB::connection('sqlite')->table('colourings')
                        ->insertGetId([
                            'book_id'   => $book_id,
                            'chapter'   => $chapter,
                            'section'   => $section,
                            'lesson'    => $lesson,
                            'page'      => $page,
                            'real_page' => $real_page,
                        ]);
                }
                $ids_sqlite[] = $colouring_id;
            }
            fclose($csv_file);
            if ($error || $book_error || $title_error) {
                DB::rollBack();
                if ($error) $message = 'Invalid csv file format.';
                else if ($title_error) $message = 'Incorrect lesson title or page number.';
                else $message = 'Incorrect book title. Please check all book titles to see if they exist in book list.';
                return back()->with('error_message', $message);
            }
            Colouring::whereNotIn('id', $ids)->delete();
            DB::connection('sqlite')->table('colourings')
                ->whereNotIn('id', $ids_sqlite)
                ->delete();
            Setting::saveSetting('colouring_update', date('Y-m-d H:i:s'));
            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error_message', 'Something went wrong.');
        }
        return redirect()->route('admin.colouring.index')->with('success_message', 'Colourings has been updated!');
    }

    public function create() {
        $books = Book::get(['id', 'title']);
        return view('admin.colouring.add', [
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
        $colouring               = new Colouring();
        $colouring['book_id']    = $request['book'];
        $colouring['chapter']    = $request['chapter'];
        $colouring['section']    = $request['section'];
        $colouring['lesson']     = $request['lesson'];
        $colouring['page']       = $request['page'];
        $colouring['real_page']  = $request['pdf_page'];
        $colouring->save();
        DB::connection('sqlite')->table('colourings')
            ->insert([
                'book_id'   => $request['book'],
                'chapter'   => $request['chapter'],
                'section'   => $request['section'],
                'lesson'    => $request['lesson'],
                'page'      => $request['page'],
                'real_page' => $request['pdf_page'],
            ]);
        Setting::saveSetting('colouring_update', date('Y-m-d H:i:s'));
        return redirect()->route('admin.colouring.index')->with('success_message', 'Successfully added!');
    }

    public function edit($id) {
        $colouring = Colouring::find($id);
        if (!$colouring) {
            return back()->with('error_message', 'Cannot find colouring information.');
        }
        return view('admin.colouring.add', [
            'colouring' => $colouring,
        ]);
    }

    public function update(Request $request, $id) {
        $colouring = Colouring::find($id);
        if (!$colouring) {
            return back()->with('error_message', 'Cannot find colouring information.');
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
        if ($colouring['chapter'] != $request['chapter']
            || $colouring['section'] != $request['section']
            || $colouring['lesson'] != $request['lesson']
            || $colouring['page'] != $request['page']
            || $colouring['real_page'] != $request['pdf_page']
        ) {
            $colouring['chapter']    = $request['chapter'];
            $colouring['section']    = $request['section'];
            $colouring['lesson']     = $request['lesson'];
            $colouring['page']       = $request['page'];
            $colouring['real_page']  = $request['pdf_page'];
            $colouring->save();
            DB::connection('sqlite')->table('colourings')
                ->where('id', $id)
                ->update([
                    'chapter'   => $request['chapter'],
                    'section'   => $request['section'],
                    'lesson'    => $request['lesson'],
                    'page'      => $request['page'],
                    'real_page' => $request['pdf_page'],
                ]);
            Setting::saveSetting('colouring_update', date('Y-m-d H:i:s'));
        }
        return back()->with('success_message', 'Successfully updated!');
    }

    public function destroy($id) {
        $colouring = Colouring::find($id);
        if (!$colouring) {
            return back()->with('error_message', 'Cannot find colouring information.');
        }
        $colouring->delete();
        DB::connection('sqlite')->table('colourings')
            ->where('id', $id)
            ->delete();
        Setting::saveSetting('colouring_update', date('Y-m-d H:i:s'));
        return back()->with('info_message', 'Successfully deleted!');
    }
}
