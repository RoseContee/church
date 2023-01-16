<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Coloring;
use App\Models\Curriculum;
use App\Models\Sermonette;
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
            'db' => asset('database/church.db'),
        ]);
    }

    public function books() {
        $books = Book::get(['id', 'title', 'pdf']);
        $book_list = [];
        foreach ($books as $book) {
            $book_list[] = [
                'id'    => $book['id'],
                'title' => $book['title'],
                'link'  => asset('public/uploads/'.$book['pdf']),
            ];
        }
        return response()->json($book_list);
    }

    public function curriculums() {
        $curriculums = Curriculum::orderBy('book_id')
            ->select(['book_id', 'chapter', 'section', 'page', 'paragraph'])
            ->paginate(1000);
        return response()->json($curriculums);
    }

    public function years() {
        $years = Year::orderBy('book_id')
            ->get(['book_id', 'years', 'page']);
        return response()->json($years);
    }

    public function coloring() {
        $coloring = Coloring::orderBy('book_id')
            ->select(['book_id', 'chapter', 'section', 'lesson', 'page', 'real_page'])
            ->paginate(1000);
        return response()->json($coloring);
    }

    public function songs() {
        $songs = Song::orderBy('book_id')
            ->select(['book_id', 'chapter', 'section', 'lesson', 'title', 'link'])
            ->paginate(1000);
        return response()->json($songs);
    }

    public function videos() {
        $videos = Video::orderBy('book_id')
            ->select(['book_id', 'chapter', 'section', 'lesson', 'title', 'link'])
            ->paginate(1000);
        return response()->json($videos);
    }

    public function sermonettes() {
        $sermonettes = Sermonette::select(['title', 'link'])
            ->paginate(1000);
        return response()->json($sermonettes);
    }
}
