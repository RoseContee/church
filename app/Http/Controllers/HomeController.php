<?php

namespace App\Http\Controllers;

use App\Mail\SendContact;
use App\Mail\Subscribe;
use App\Models\Book;
use App\Models\Curriculum;
use App\Models\Setting;
use App\Models\Year;
use App\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;

class HomeController extends Controller
{
    public function index() {
        return view('index')->with([
            'menu' => 'index',
        ]);
    }

    public function curriculum() {
        $books = Book::where('category_id', '<', 6)->get();
        $result = [[], [], [], [], [], []];
        foreach ($books as $book) {
            $result[$book['category_id']][] = $book;
        }
        return view('curriculum')->with([
            'menu' => 'curriculum',
            'books' => $result,
        ]);
    }

    public function getPage(Request $request) {
        $year = Year::where('book_id', $request['book'])
            ->where('years', 'like', '%,'.$request['year'].',%')
            ->first();
        if ($year) {
            return response(['page' => $year['page']]);
        }
        return response(['page' => 0]);
    }

    public function spiritualSubjects() {
        $book = Book::where('category_id', 6)->first();
        return view('spiritual-subjects')->with([
            'menu' => 'spiritual-subjects',
            'book' => $book,
        ]);
    }

    public function search(Request $request) {
        $books = Book::get();
        return view('search')->with([
            'menu' => 'search',
            'books' => $books,
            'param' => $request,
            'suggestions' => [],
        ]);
    }

    public function postSearch(Request $request) {
        $rule = [
            'keyword' => ['required'],
            'type' => ['required'],
        ];
        if ($request['type'] == 'one') {
            $rule['book'] = ['required'];
        } else if ($request['type'] == 'multiple') {
            $rule['books'] = ['required', 'array'];
        }
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Please input keyword and select book');
        }
        $keyword = preg_replace('/\s+/', ' ', $request['keyword']);
        $type = $request['type'];
        //DB::enableQueryLog();
        $query = Curriculum::with(['book'])->orderBy('book_id')->orderBy('page');
        if ($type == 'one') {
            $query = $query->where('book_id', $request['book']);
        } else if ($type == 'multiple') {
            $query = $query->whereIn('book_id', $request['books']);
        }
        $results = $query->get();
        $data = [];
        $keywords = preg_split('/\s+or\s+/i', $keyword);
        if (count($keywords) > 1) {
            foreach ($results as $result) {
                $array = []; $found = false;
                foreach ($keywords as $keyword) {
                    $key = trim($keyword);
                    if (in_array($key, $array)) continue;
                    $array[] = $key;
                    $query = preg_process($key);
                    if (preg_match("/^$query|\s+$query/mi", $result['paragraph'])) {
                        $found = true; break;
                    }
                    if (strpos($key, '.') !== false) {
                        $key = str_replace('.', '', $key);
                        $query = preg_process($key);
                        if (preg_match("/^$query|\s+$query/mi", $result['paragraph'])) {
                            $found = true; break;
                        }
                    } else if (preg_match('/(^St\s+|\s+St\s+)/mi', $key)) {
                        $key = preg_replace('/(^St\s+|\s+St\s+)/i', 'St. ', $key);
                        $query = preg_process($key);
                        if (preg_match("/^$query|\s+$query/mi", $result['paragraph'])) {
                            $found = true; break;
                        }
                    }
                }
                if ($found) {
                    $data[] = $result;
                }
            }
        } else {
            $keywords = preg_split('/\s+and\s+/i', $keyword);
            foreach ($results as $result) {
                $array = []; $found = 0;
                foreach ($keywords as $keyword) {
                    $key = trim($keyword);
                    if (in_array($key, $array)) continue;
                    $array[] = $key;
                    if (strpos($key, '.') !== false) {
                        $query = preg_process($key);
                        $key = str_replace('.', '', $key);
                        $query1 = preg_process($key);
                        if (preg_match("/^$query|\s+$query/mi", $result['paragraph'])
                            || preg_match("/^$query1|\s+$query1/mi", $result['paragraph'])) {
                            $found++;
                        }
                    } else {
                        if (preg_match('/(^St\s+|\s+St\s+)/mi', $key)) {
                            $query = preg_process($key);
                            $key = preg_replace('/(^St\s+|\s+St\s+)/i', 'St. ', $key);
                            $query1 = preg_process($key);
                            if (preg_match("/^$query|\s+$query/mi", $result['paragraph'])
                                || preg_match("/^$query1|\s+$query1/mi", $result['paragraph'])) {
                                $found++;
                            }
                        } else {
                            $query = preg_process($key);
                            if (preg_match("/^$query|\s+$query/mi", $result['paragraph'])) {
                                $found++;
                            }
                        }
                    }
                }
                if ($found == count($array)) {
                    $data[] = $result;
                }
            }
        }
        //dd(DB::getQueryLog());

        $books = Book::get();

        $suggestions = [];
        $keywords = preg_split('/[^a-zA-Z0-9\']+/', $keyword);
        $spellLink = pspell_new("en");
        foreach ($keywords as $keyword) {
            if (!pspell_check($spellLink, $keyword)) {
                $suggestions[$keyword] = pspell_suggest($spellLink, $keyword);
                break;
            }
        }

        return view('search')->with([
            'menu' => 'search',
            'books' => $books,
            'results' => $data,
            'param' => $request,
            'suggestions' => $suggestions,
        ]);
    }

    public function contactUS() {
        return view('contact-us')->with([
            'menu' => 'contact-us',
        ]);
    }

    public function postContactUS(Request $request) {
        $rule = [
            'name' => ['required'],
            'email' => ['required', 'email'],
            'city' => ['required'],
            'country' => ['required'],
            'feedback' => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation');
        }
        try {
            $email = Setting::getSetting('contact_email');
            Mail::to($email)->send(new SendContact($request));
        } catch(\Exception $exception) {
            //return back()->withInput()->with('error_message', $exception->getMessage());
            return back()->withInput()->with('error_message', 'Sorry! some went wrong.');
        }
        return back()->with('info_message', 'Your mail has been sent.');
    }

    public function aboutUS() {
        return view('about-us')->with([
            'menu' => 'about-us',
        ]);
    }

    public function subscribe(Request $request) {
        $rule = [
            'email' => ['required', 'email'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return response(['success' => false, 'errors' => $validator->errors()]);
        }
        try {
            $email = $request['email'];
            Mail::to($email)->send(new Subscribe());
        } catch(\Exception $exception) {
            return response(['success' => false, 'errors' => ['message' => $exception->getMessage()]]);
            return response(['success' => false, 'errors' => ['message' => 'Sorry! some went wrong.']]);
        }
        return response([
            'success' => true,
            'message' => 'Thank you for subscribing to the Coptic SSC newsletter.'
        ]);
    }
}
