<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateColoringsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('colorings', function (Blueprint $table) {
            $table->id();
            $table->integer('book_id');
            $table->string('chapter')->nullable();
            $table->string('section')->nullable();
            $table->string('lesson')->nullable();
            $table->integer('page');
            $table->string('real_page', 5)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('colorings');
    }
}
