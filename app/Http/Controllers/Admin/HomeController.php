<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Curriculum;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\View;
use Illuminate\Validation\Rule;

class HomeController extends Controller
{
    private $categories = [
        '', 'Sunday School', 'Servant\'s Prep', 'Hymns of Praise', 'Contemporary Issues', 'Church Agape Sessions', 'Spiritual Subjects'
    ];

    public function index($category_id = 1) {
        if ($category_id < 1 || $category_id > 6) {
            return back()->with('error_message', 'Cannot find book category');
        }
        $books = Book::where('category_id', $category_id)->get();
        return view('admin.book.index')->with([
            'menu' => 'Book',
            'submenu' => $category_id,
            'books' => $books,
            'category' => $this->categories[$category_id],
        ]);
    }

    public function getAddBook($category_id) {
        if ($category_id < 1 || $category_id > 6) {
            return back()->with('error_message', 'Cannot find book category');
        }
        return view('admin.book.add')->with([
            'menu' => 'Book',
            'submenu' => $category_id,
            'category' => $this->categories[$category_id],
        ]);
    }

    public function postAddBook($category_id, Request $request) {
        if ($category_id < 1 || $category_id > 6) {
            return back()->with('error_message', 'Cannot find book category');
        }
        $rule = [
            'pdf' => ['required', 'file', 'mimetypes:application/pdf'],
            'title' => ['required'],
        ];
        if ($request['e_book']) {
            $rule['e_book'] = ['url'];
        }
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation');
        }
        $file = $request->file('pdf');
        $filename = $file->getClientOriginalName();
        if (!($filename = Storage::putFileAs('pdfs', $file, $filename))) {
            return back()->withInput()->with('error_message', 'Cannot upload file');
        }
        $book = new Book();
        $book['category_id'] = $category_id;
        $book['title'] = $request['title'];
        $book['pdf'] = $filename;
        $book['e_book'] = $request['e_book'];
        $book->save();

        $this->parsePDF($book['id'], $filename, $book['title']);

        return redirect()->route('admin.books', $category_id)->with('info_message', 'Successfully added');
    }

    public function getUpdateBook($book_id) {
        $book = Book::find($book_id);
        if (empty($book)) {
            return back()->with('error_message', 'Cannot find book data');
        }
        return view('admin.book.add')->with([
            'menu' => 'Book',
            'submenu' => $book['category_id'],
            'book' => $book,
        ]);
    }

    public function postUpdateBook($book_id, Request $request) {
        $book = Book::find($book_id);
        if (empty($book)) {
            return back()->with('error_message', 'Cannot find book data');
        }
        $rule = [
            //'title' => ['required'],
        ];
        if ($request['pdf']) {
            $rule['pdf'] = ['required', 'file', 'mimetypes:application/pdf'];
        }
        if ($request['e_book']) {
            $rule['e_book'] = ['url'];
        }
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation');
        }
        //$book['title'] = $request['title'];
        $book['e_book'] = $request['e_book'];
        $book->save();

        if ($request->hasFile('pdf')) {
            $file = $request->file('pdf');
            $filename = $file->getClientOriginalName();
            if (!($filename = Storage::putFileAs('pdfs', $file, $filename))) {
                return back()->withInput()->with('error_message', 'Cannot upload file');
            }
            if ($book['pdf'] != $filename) {
                unlink(public_path().'/uploads/'.$book['pdf']);
            }
            $book['pdf'] = $filename;
            $book->save();

            $this->parsePDF($book['id'], $filename, $book['title']);
        }
        return redirect()->route('admin.books', $book['category_id'])->with('info_message', 'Successfully updated');
    }

    public function deleteBook(Request $request) {
        $book_id = $request['book_id'];
        Book::where('id', $book_id)->delete();
        Curriculum::where('book_id', $book_id)->delete();
        return back()->with('info_message', 'Successfully deleted');
    }

    public function getSetting() {
        $env_path = base_path('.env');
        $content = file_get_contents($env_path);
        $env = [];
        preg_match('/^MAIL_HOST=([^\s]*)/mi', $content, $matches);
        $env['smtp_host'] = $matches[1];
        preg_match('/^MAIL_PORT=([^\s]*)/mi', $content, $matches);
        $env['smtp_port'] = $matches[1];
        preg_match('/^MAIL_USERNAME=([^\s]*)/mi', $content, $matches);
        $env['smtp_email'] = $matches[1];
        preg_match('/^MAIL_ENCRYPTION=([^\s]*)/mi', $content, $matches);
        $env['smtp_encryption'] = $matches[1];

        return view('admin.setting.index')->with([
            'menu' => 'Setting',
            'env' => $env,
        ]);
    }

    public function postSetting(Request $request) {
        $rule = [
            'email' => ['required', 'email'],
            'smtp_host' => ['required'],
            'smtp_port' => ['required', 'numeric'],
            'smtp_encryption' => ['required', Rule::in(['ssl', 'tls'])],
            'smtp_email' => ['required', 'email'],
            'contact_email' => ['required', 'email'],
            'video_tutorial' => ['required', 'url'],
        ];
        if ($request['password'] || $request['password_confirmation']) {
            $rule['password'] = ['required', 'confirmed'];
        }
        if ($request['twitter_link']) $rule['twitter_link'] = 'url';
        if ($request['facebook_link']) $rule['facebook_link'] = 'url';
        if ($request['instagram_link']) $rule['instagram_link'] = 'url';
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation');
        }
        $user = User::find(Auth::id());
        $user['email'] = $request['email'];
        if ($request['password']) $user['password'] = bcrypt($request['password']);
        $user->save();

        Setting::saveSetting([
            'contact_email' => $request['contact_email'],
            'video_tutorial' => $request['video_tutorial'],
            'twitter_link' => $request['twitter_link'],
            'facebook_link' => $request['facebook_link'],
            'instagram_link' => $request['instagram_link'],
        ]);

        $env_path = base_path('.env');
        $env = file_get_contents($env_path);
        $env = preg_replace('/MAIL_HOST=.*\s/', "MAIL_HOST=".$request['smtp_host']."\n", $env);
        $env = preg_replace('/MAIL_PORT=.*\s/', "MAIL_PORT=".$request['smtp_port']."\n", $env);
        $env = preg_replace('/MAIL_ENCRYPTION=.*\s/', "MAIL_ENCRYPTION=".$request['smtp_encryption']."\n", $env);
        $env = preg_replace('/MAIL_USERNAME=.*\s/', "MAIL_USERNAME=".$request['smtp_email']."\n", $env);
        if (!empty($request['smtp_email_password'])) {
            $env = preg_replace('/MAIL_PASSWORD=.*\s/', "MAIL_PASSWORD=".$request['smtp_email_password']."\n", $env);
        }
        file_put_contents($env_path, $env);

        return back()->with('info_message', 'Successfully updated');
    }

    private function parsePDF($book_id, $file, $title) {
        $PAGE_SEPARATOR = "===1234567890123456789012345678901234567890===";

        $path = public_path();
        copy("$path/uploads/$file", "$path/pdfparser/test/data/default.pdf");
        exec("node $path/pdfparser/node_modules/mocha/bin/_mocha $path/pdfparser/test");
        unlink("$path/pdfparser/test/data/default.pdf");
        $file = "$path/pdfparser/test/data/default.pdf.txt";
        if (!file_exists($file)) {
            return false;
        }
        $content = file_get_contents($file);
        unlink($file);
        $pages = explode($PAGE_SEPARATOR, $content);

        Curriculum::where('book_id', $book_id)->delete();
        ////Year::where('book_id', $book_id)->delete();

        $menu = $menu_temp = [];
        $menu_start = 0; $last_chapter = $last_section = -1;
        $chapter = $section = null;
        for ($page = 0; $page < count($pages); $page++) {
            $text = $pages[$page];
            $text = str_replace("\t", "", $text);
            if ((($menu_start == 0 && (preg_match('/\s*table\s*of\s*contents\s*/i', $text) || preg_match('/\s*ttaabbllee\s*ooff\s*ccoonntteennttss\s*/i', $text))) || $menu_start == 1)
                && preg_match('/\s*[.][.][.]+\s*[0-9]+/', $text)) {
                $menu_temp = array_merge($menu_temp, explode("\n", $text));
                if ($menu_start == 0) $menu_start = 1;
            } else {
                if ($menu_start == 1) {
                    $k = 0;
                    for ($i = 0; $i < count($menu_temp); $i++) {
                        $text_temp = strtoupper(preg_replace('/[[:^alpha:]]/', '', $menu_temp[$i]));
                        if ($text_temp == 'TABLEOFCONTENTS') {
                            if (!$k) $k++;
                            continue;
                        }
                        if (preg_match('/\s*[.][.][.]+\s*[0-9]+/', $menu_temp[$i])) {
                            $menu[$k] = empty($menu[$k]) ? $text_temp : $menu[$k].$text_temp;
                            $k++;
                        } elseif ($k >= 0) {
                            $menu[$k] = $text_temp;
                        }
                    }
                    $menu_start = 2;
                }
                $paragraph = ''; $k = $content = 0; $real_page = null;
                $lines = explode("\n", $text);
                for ($i = 0; $i < count($lines); $i++) {
                    $text = trim(preg_replace('/[[:^print:]]/', ' ', $lines[$i]));
                    $text_temp = preg_replace('/[[:^alpha:]]/', '', $text);
                    $real_page_length = strlen(preg_replace('/[[:^alnum:]]/', '', $text));
                    if ($k == 0 && empty($real_page) && strlen($text)
                        && $real_page_length > 0 && $real_page_length < 5) $real_page = $text;
                    if (($k == 0 || strlen($text)) && strlen($text_temp) == 0) continue;
                    if (!empty($text)) {
                        $k++;
                        if ($menu_start == 2) {
                            if ($k == 1) {
                                if ($content < 2) {
                                    $number = $this->check_menu($text_temp, $menu, $last_chapter, $pos);
                                    if ($number > -1) {
                                        if ($content == 0 && $number >= $last_chapter && $pos == 0) {
                                            $chapter = $text; $section = null; $content = 1;
                                            $last_chapter = $number;
                                            $last_section = $last_chapter;
                                            $k--;
                                        } else if ($content == 1 && $number == $last_chapter && $pos > 0) {
                                            $chapter .= ' '.$text;
                                            $k--;
                                        } else {
                                            $content = 2;
                                        }
                                    } else if ($content == 1) {
                                        $content = 2;
                                    }
                                }
                                if ($content == 2 || $content == 3) {
                                    $number = $this->check_menu($text_temp, $menu, $last_section, $pos);
                                    if ($number > -1) {
                                        if ($content == 2 && $number >= $last_section && $pos == 0) {
                                            $section = $text; $content = 3;
                                            $last_section = $number;
                                            $k--;
                                        } else if ($content == 3 && $number == $last_section && $pos > 0) {
                                            $section .= ' '.$text;
                                            $k--;
                                        } else {
                                            $content = 4;
                                        }
                                    } else {
                                        $content = 4;
                                    }
                                }
                            }
                        }
                        $paragraph .= (!empty($paragraph) ? "\n" : ' ').$text;
                    }
                    if ((empty($text) || $i + 1 == count($lines)) && !empty($paragraph)) {
                        $curriculum = new Curriculum();
                        $curriculum['book_id'] = $book_id;
                        $curriculum['chapter'] = $chapter;
                        $curriculum['section'] = $section;
                        $curriculum['page'] = $page + 1;
                        $curriculum['real_page'] = $real_page;
                        $curriculum['paragraph'] = $paragraph;
                        $curriculum->save();

                        $paragraph = '';
                    }
                }
            }
        }
        return true;
    }

    private function check_menu($text, $menu, $last, &$pos) {
        for ($i = $last > -1 ? $last : 0; $i < count($menu); $i++) {
            if (($pos = stripos($menu[$i], $text)) !== false) return $i;
        }
        return -1;
    }
}
