<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Colouring;
use App\Models\Curriculum;
use App\Models\Sermonette;
use App\Models\Setting;
use App\Models\Song;
use App\Models\Video;
use App\Models\Year;
use Illuminate\Http\Request;

class DownloadController extends Controller
{
    public function all() {
        $books = Book::pluck('pdf', 'id');
        foreach ($books as $key => $book) {
            $books[$key] = asset('public/uploads/'.$book);
        }
        return response()->json([
            'books' => $books,
            'db'    => asset('database/church.db'),
        ]);
    }

    public function books() {
        $books = Book::get(['id', 'title', 'pdf']);
        $book_list = [];
        foreach ($books as $book) {
            $book_list[] = [
                'id'          => $book['id'],
                'category_id' => $book['category_id'],
                'title'       => $book['title'],
                'link'        => asset('public/uploads/'.$book['pdf']),
            ];
        }
        $updated_at = Setting::getSetting('books_update');
        return response()->json([
            'books'      => $book_list,
            'updated_at' => $updated_at,
        ]);
    }

    public function curriculums() {
        $curriculums = Curriculum::select(['id', 'book_id', 'chapter', 'section', 'page', 'paragraph'])
            ->paginate(1000);
        $updated_at = Setting::getSetting('curriculums_update');
        return response()->json([
            'curriculums' => $curriculums,
            'updated_at'  => $updated_at,
        ]);
    }

    public function years() {
        $years = Year::get(['id', 'book_id', 'years', 'page']);
        $updated_at = Setting::getSetting('years_update');
        return response()->json([
            'years'      => $years,
            'updated_at' => $updated_at,
        ]);
    }

    public function colouring() {
        $colouring = Colouring::select(['id', 'book_id', 'chapter', 'section', 'lesson', 'page', 'real_page'])
            ->paginate(1000);
        $updated_at = Setting::getSetting('colouring_update');
        return response()->json([
            'colouring'   => $colouring,
            'updated_at' => $updated_at,
        ]);
    }

    public function songs() {
        $songs = Song::select(['id', 'book_id', 'chapter', 'section', 'lesson', 'title', 'link'])
            ->paginate(1000);
        $updated_at = Setting::getSetting('songs_update');
        return response()->json([
            'songs'      => $songs,
            'updated_at' => $updated_at,
        ]);
    }

    public function videos() {
        $videos = Video::select(['id', 'book_id', 'chapter', 'section', 'lesson', 'title', 'link'])
            ->paginate(1000);
        $updated_at = Setting::getSetting('videos_update');
        return response()->json([
            'videos'     => $videos,
            'updated_at' => $updated_at,
        ]);
    }

    public function sermonettes() {
        $sermonettes = Sermonette::select(['id', 'title', 'link', 'created_at'])
            ->paginate(1000);
        $sermonettes = json_decode(json_encode($sermonettes), true);
        for ($i = 0; $i < count($sermonettes['data']); $i++) {
            $sermonettes['data'][$i]['created_at'] = date('F Y', strtotime($sermonettes['data'][$i]['created_at']));
        }
        $updated_at = Setting::getSetting('sermonettes_update');
        return response()->json([
            'sermonettes' => $sermonettes,
            'updated_at'  => $updated_at,
        ]);
    }
}
