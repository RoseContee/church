<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Coloring extends Model
{
    protected $fillable = [
        'book_id', 'chapter', 'section', 'lesson', 'page', 'real_page',
    ];

    public function book() {
        return $this->belongsTo(Book::class);
    }
}
