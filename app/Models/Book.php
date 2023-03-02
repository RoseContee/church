<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'category_id', 'title', 'e_book', 'pdf',
    ];

    public function curriculums() {
        return $this->hasMany(Curriculum::class);
    }

    public function years() {
        return $this->hasMany(Year::class);
    }

    public function colourings() {
        return $this->hasMany(Colouring::class);
    }

    public function songs() {
        return $this->hasMany(Song::class);
    }

    public function videos() {
        return $this->hasMany(Video::class);
    }
}
