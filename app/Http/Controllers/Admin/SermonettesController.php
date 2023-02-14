<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Sermonette;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\View;

class SermonettesController extends Controller
{
    public function __construct() {
        View::share('menu', 'Sermonettes');
    }

    public function index() {
        $sermonettes = Sermonette::get();
        return view('admin.sermonettes.index', [
            'sermonettes' => $sermonettes,
        ]);
    }

    public function download() {
        $sermonettes = Sermonette::get();
        $callback = function() use($sermonettes) {
            $file = fopen('php://output', 'w');
            fputcsv($file, [
                'Title', 'Link',
            ]);
            foreach ($sermonettes as $sermonette) {
                fputcsv($file, [
                    $sermonette['title'],
                    $sermonette['link'],
                ]);
            }
            fclose($file);
        };
        $date = date('Y-m-d');
        $fileName = "sermonettes-$date.csv";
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
            'url' => route('admin.sermonettes.upload'),
            'cancel_url' => route('admin.sermonettes.index'),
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
        try {
            DB::beginTransaction();
            Sermonette::truncate();
            DB::connection('sqlite')->table('sermonettes')->truncate();
            $i = 0; $error = $title_error = $link_error = false;
            $now = now(); $created_at = date('F Y');
            $csv = $request->file('csv');
            $filepath = $csv->getRealPath();
            $csv_file = fopen($filepath, 'r');
            while (($row = fgetcsv($csv_file)) !== FALSE) {
                if (count($row) != 2) {
                    $error = true; break;
                }
                if ($i++ == 0
                    && !strcasecmp($row[0], 'Title')
                    && !strcasecmp($row[1], 'Link')
                ) continue;
                if (!$row[0]) {
                    $title_error = true; break;
                } else if (filter_var($row[1], FILTER_VALIDATE_URL) === false
                    || (stripos($row[1], 'youtube.com/watch?v=') !== false
                        && stripos($row[1], 'youtu.be/') !== false
                    )
                ) {
                    $link_error = true; break;
                }
                Sermonette::create([
                    'title' => $row[0],
                    'link'  => $row[1],
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
                DB::connection('sqlite')->table('sermonettes')
                    ->insert([
                        'title' => $row[0],
                        'link'  => $row[1],
                        'created_at' => $created_at,
                    ]);
            }
            fclose($csv_file);
            if ($error || $title_error || $link_error) {
                DB::rollBack();
                if ($error) $message = 'Invalid csv file format.';
                else if ($title_error) $message = 'Incorrect sermonette title.';
                else $message = 'Invalid video link. Please upload only the YouTube link.';
                return back()->with('error_message', $message);
            }
            Setting::saveSetting('sermonettes_update', date('Y-m-d H:i:s'));
            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error_message', 'Something went wrong.');
        }
        return redirect()->route('admin.sermonettes.index')->with('success_message', 'Sermonettes has been updated!');
    }

    public function create() {
        return view('admin.sermonettes.add');
    }

    public function store(Request $request) {
        $rule = [
            'title' => ['required'],
            'link'  => ['required', 'url'],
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
        $now = now(); $created_at = date('F Y');
        $sermonette          = new Sermonette();
        $sermonette['title'] = $request['title'];
        $sermonette['link']  = $link;
        $sermonette['created_at'] = $now;
        $sermonette['updated_at'] = $now;
        $sermonette->save();
        DB::connection('sqlite')->table('sermonettes')
            ->insert([
                'title' => $request['title'],
                'link'  => $link,
                'created_at' => $created_at,
            ]);
        Setting::saveSetting('sermonettes_update', date('Y-m-d H:i:s'));
        return redirect()->route('admin.sermonettes.index')->with('success_message', 'Successfully saved!');
    }

    public function edit($id) {
        $sermonette = Sermonette::find($id);
        if (!$sermonette) {
            return back()->with('error_message', 'Cannot find sermonette information.');
        }
        return view('admin.sermonettes.add', [
            'sermonette' => $sermonette,
        ]);
    }

    public function update(Request $request, $id) {
        $sermonette = Sermonette::find($id);
        if (!$sermonette) {
            return back()->with('error_message', 'Cannot find sermonette information.');
        }
        $rule = [
            'title' => ['required'],
            'link'  => ['required', 'url'],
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
        if ($sermonette['title'] != $request['title']
            || $sermonette['link'] != $link
        ) {
            $sermonette['title'] = $request['title'];
            $sermonette['link']  = $link;
            $sermonette->save();
            DB::connection('sqlite')->table('sermonettes')
                ->where('id', $id)
                ->update([
                    'title' => $request['title'],
                    'link'  => $link,
                ]);
            Setting::saveSetting('sermonettes_update', date('Y-m-d H:i:s'));
        }
        return back()->with('success_message', 'Successfully updated!');
    }

    public function destroy($id) {
        $sermonette = Sermonette::find($id);
        if (!$sermonette) {
            return back()->with('error_message', 'Cannot find sermonette information.');
        }
        $sermonette->delete();
        DB::connection('sqlite')->table('sermonettes')
            ->where('id', $id)
            ->delete();
        return back()->with('info_message', 'Successfully deleted!');
    }
}
