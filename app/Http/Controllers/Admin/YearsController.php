<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Setting;
use App\Models\Year;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\View;

class YearsController extends Controller
{
    public function __construct() {
        View::share('menu', 'Years');
    }

    public function index() {
        $years = Year::with(['book'])
            ->has('book')
            ->orderBy('book_id')
            ->orderBy('page')
            ->get();
        return view('admin.years.index', [
            'years' => $years,
        ]);
    }

    public function download() {
        $years = Year::with(['book'])
            ->has('book')
            ->orderBy('book_id')
            ->orderBy('page')
            ->get();
        $callback = function() use($years) {
            $file = fopen('php://output', 'w');
            fputcsv($file, [
                'Book', 'Years', 'Page'
            ]);
            foreach ($years as $year) {
                fputcsv($file, [
                    $year['book']['title'],
                    trim($year['years'], ','),
                    $year['page'],
                ]);
            }
            fclose($file);
        };
        $date = date('Y-m-d');
        $fileName = "years-index-$date.csv";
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
            'url'        => route('admin.years.upload'),
            'cancel_url' => route('admin.years.index'),
        ]);
    }

    private function parseYears($years) {
        $years = explode(',', trim($years, ','));
        foreach ($years as $y) {
            if (is_int(trim($y))) {
                $years = false; break;
            }
        }
        return $years;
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
            Year::truncate();
            DB::connection('sqlite')->table('years')->truncate();
            $i = 0; $error = false;
            $csv = $request->file('csv');
            $filepath = $csv->getRealPath();
            $csv_file = fopen($filepath, 'r');
            while (($row = fgetcsv($csv_file)) !== FALSE) {
                if (count($row) != 3) {
                    $error = true; break;
                }
                if ($i++ == 0
                    && !strcasecmp($row[0], 'Book')
                    && !strcasecmp($row[1], 'Years')
                    && !strcasecmp($row[2], 'Page')
                ) continue;
                if (empty($books[$row[0]]) || $this->parseYears($row[1]) === false || is_int($row[2])) {
                    $error = true; break;
                }
                Year::create([
                    'book_id'   => $books[$row[0]],
                    'years'     => $row[1],
                    'page'      => $row[2],
                ]);
                DB::connection('sqlite')->table('years')
                    ->insert([
                        'book_id'   => $books[$row[0]],
                        'years'     => $row[1],
                        'page'      => $row[2],
                    ]);
            }
            fclose($csv_file);
            if ($error) {
                DB::rollBack();
                return back()->with('error_message', 'Invalid csv file format.');
            }
            Setting::saveSetting('years_update', date('Y-m-d H:i:s'));
            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error_message', 'Something went wrong.');
        }
        return redirect()->route('admin.years.index')->with('success_message', 'Years index has been updated!');
    }

    public function create() {
        $books = Book::get(['id', 'title']);
        return view('admin.years.add', [
            'books' => $books,
        ]);
    }

    public function store(Request $request) {
        $rule = [
            'book'  => ['required', 'exists:books,id'],
            'years' => ['required'],
            'page'  => ['required', 'integer'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation rules.');
        }
        $years = $this->parseYears($request['years']);
        if ($years === false) {
            $validator->errors()->add('years', 'The years should be integers separated by comma.');
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation rules.');
        }
        $years = ','.implode(',', $years).',';
        $year            = new Year();
        $year['book_id'] = $request['book'];
        $year['years']   = $years;
        $year['page']    = $request['page'];
        $year->save();
        DB::connection('sqlite')->table('years')
            ->insert([
                'book_id' => $request['book'],
                'years'   => $years,
                'page'    => $request['page'],
            ]);
        Setting::saveSetting('years_update', date('Y-m-d H:i:s'));
        return redirect()->route('admin.years.index')->with('success_message', 'Successfully added!');
    }

    public function edit($id) {
        $year = Year::find($id);
        if (!$year) {
            return back()->with('error_message', 'Cannot find year index.');
        }
        return view('admin.years.add', [
            'year' => $year,
        ]);
    }

    public function update(Request $request, $id) {
        $year = Year::find($id);
        if (!$year) {
            return back()->with('error_message', 'Cannot find year index.');
        }
        $rule = [
            'years' => ['required'],
            'page'  => ['required', 'integer'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation rules.');
        }
        $years = $this->parseYears($request['years']);
        if ($years === false) {
            $validator->errors()->add('years', 'The years should be integers separated by comma.');
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation rules.');
        }
        $years = ','.implode(',', $years).',';
        if ($year['years'] != $years
            || $year['page'] != $request['page']
        ) {
            $year['years']  = $years;
            $year['page']   = $request['page'];
            $year->save();
            DB::connection('sqlite')->table('years')
                ->where('id', $id)
                ->update([
                    'years'   => $years,
                    'page'    => $request['page'],
                ]);
            Setting::saveSetting('years_update', date('Y-m-d H:i:s'));
        }
        return back()->with('success_message', 'Successfully updated!');
    }

    public function destroy($id) {
        $year = Year::find($id);
        if (!$year) {
            return back()->with('error_message', 'Cannot find year index.');
        }
        $year->delete();
        DB::connection('sqlite')->table('years')
            ->where('id', $id)
            ->delete();
        return back()->with('info_message', 'Successfully deleted!');
    }
}
