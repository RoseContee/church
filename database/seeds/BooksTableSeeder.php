<?php

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BooksTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $now = now();
        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Preschool Workbook',
            'e_book'     => 'https://online.fliphtml5.com/wmxi/bbcz/#p=1',
            'pdf'        => 'pdfs/Preschool_Workbook.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Pre School',
            'e_book'     => 'https://online.fliphtml5.com/hjprp/yjvp/',
            'pdf'        => 'pdfs/Pre_School.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 1',
            'e_book'     => 'https://online.fliphtml5.com/hjprp/tlnc/',
            'pdf'        => 'pdfs/Grade_1.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 2',
            'e_book'     => 'https://online.fliphtml5.com/hjprp/zpxv/',
            'pdf'        => 'pdfs/Grade_2.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 3',
            'e_book'     => 'https://online.fliphtml5.com/cemiz/rvvf/',
            'pdf'        => 'pdfs/Grade_3.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 4',
            'e_book'     => 'https://online.fliphtml5.com/cemiz/awnx/',
            'pdf'        => 'pdfs/Grade_4.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 5',
            'e_book'     => 'https://online.fliphtml5.com/cemiz/bxpo/',
            'pdf'        => 'pdfs/Grade_5.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 6',
            'e_book'     => 'https://online.fliphtml5.com/cemiz/warg/',
            'pdf'        => 'pdfs/Grade_6.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 7',
            'e_book'     => 'https://online.fliphtml5.com/wmxi/ijfj/#p=1',
            'pdf'        => 'pdfs/Grade_7.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 8',
            'e_book'     => 'https://online.fliphtml5.com/wmxi/buwh/#p=1',
            'pdf'        => 'pdfs/Grade_8.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 9',
            'e_book'     => 'https://online.fliphtml5.com/wmxi/nydz/',
            'pdf'        => 'pdfs/Grade_9.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 10',
            'e_book'     => 'https://online.fliphtml5.com/wmxi/ovpc/#p=1',
            'pdf'        => 'pdfs/Grade_10.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 11',
            'e_book'     => 'https://online.fliphtml5.com/wmxi/twxd/#p=1',
            'pdf'        => 'pdfs/Grade_11.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title'      => 'Grade 12',
            'e_book'     => 'https://online.fliphtml5.com/wmxi/ulsj/#p=1',
            'pdf'        => 'pdfs/Grade_12.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 2,
            'title'      => 'Servants Prep',
            'e_book'     => 'https://online.fliphtml5.com/wmxi/bhoy/#p=1',
            'pdf'        => 'pdfs/Servants_Prep.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 3,
            'title'      => 'Hymns Of Praise',
            'e_book'     => 'https://online.fliphtml5.com/wmxi/ricm/#p=1',
            'pdf'        => 'pdfs/Hymns_of_Praise_Book2016.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 4,
            'title'      => 'Contemporary Issues',
            'e_book'     => 'https://online.fliphtml5.com/cemiz/uorg/',
            'pdf'        => 'pdfs/Contemporary_Issues2019.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 5,
            'title'      => 'Church Agape Sessions After The Divine Liturgy',
            'e_book'     => 'https://online.fliphtml5.com/hjprp/lusu/',
            'pdf'        => 'pdfs/church_agape_sessions_after_the_divine_liturgy.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('books')->insert([
            'category_id' => 6,
            'title'      => 'Spiritual Subjects',
            'e_book'     => 'https://online.fliphtml5.com/aaag/kvxi/',
            'pdf'        => 'pdfs/Spiritual_Subjects.pdf',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
    }
}
