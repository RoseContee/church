<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Curriculum extends Model
{
    protected $table = 'curriculums';
    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'book_id', 'chapter', 'section', 'page', 'paragraph'
    ];

    public function book() {
        return $this->belongsTo(Book::class);
    }
}
