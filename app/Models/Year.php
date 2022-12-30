<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Year extends Model
{
    protected $fillable = [
        'book_id', 'page', 'years',
    ];

    public function book() {
        return $this->belongsTo(Book::class);
    }
}
