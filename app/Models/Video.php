<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Video extends Model
{
    protected $fillable = [
        'book_id', 'chapter', 'section', 'lesson', 'title', 'link',
    ];

    public function book() {
        return $this->belongsTo(Book::class);
    }
}
