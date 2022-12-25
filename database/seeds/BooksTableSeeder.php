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
        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Preschool Workbook',
            'e_book' => 'http://online.fliphtml5.com/wmxi/bbcz/#p=1',
            'pdf' => 'pdfs/Preschool_Workbook.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Preschool',
            'e_book' => 'https://online.fliphtml5.com/hjprp/yjvp/',
            'pdf' => 'pdfs/PreSchool.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 01',
            'e_book' => 'https://online.fliphtml5.com/hjprp/tlnc/',
            'pdf' => 'pdfs/Grade_01.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 02',
            'e_book' => 'https://online.fliphtml5.com/hjprp/zpxv/',
            'pdf' => 'pdfs/Grade_02.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 03',
            'e_book' => 'https://online.fliphtml5.com/cemiz/rvvf/',
            'pdf' => 'pdfs/Grade_03.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 04',
            'e_book' => 'https://online.fliphtml5.com/cemiz/awnx/',
            'pdf' => 'pdfs/Grade_04.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 05',
            'e_book' => 'https://online.fliphtml5.com/cemiz/bxpo/',
            'pdf' => 'pdfs/Grade_05.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 06',
            'e_book' => 'https://online.fliphtml5.com/cemiz/warg/',
            'pdf' => 'pdfs/Grade_06.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 07',
            'e_book' => 'http://online.fliphtml5.com/wmxi/ijfj/#p=1',
            'pdf' => 'pdfs/Grade_07.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 08',
            'e_book' => 'http://online.fliphtml5.com/wmxi/buwh/#p=1',
            'pdf' => 'pdfs/Grade_08.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 09',
            'e_book' => 'http://online.fliphtml5.com/wmxi/nydz/',
            'pdf' => 'pdfs/Grade_09.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 10',
            'e_book' => 'http://online.fliphtml5.com/wmxi/ovpc/#p=1',
            'pdf' => 'pdfs/Grade_10.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 11',
            'e_book' => 'http://online.fliphtml5.com/wmxi/twxd/#p=1',
            'pdf' => 'pdfs/Grade_11.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 1,
            'title' => 'Grade 12',
            'e_book' => 'http://online.fliphtml5.com/wmxi/ulsj/#p=1',
            'pdf' => 'pdfs/Grade_12.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 2,
            'title' => 'Servants Prep',
            'e_book' => 'http://online.fliphtml5.com/wmxi/bhoy/#p=1',
            'pdf' => 'pdfs/Servants_Prep.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 3,
            'title' => 'Hymns of Praise Book2016',
            'e_book' => 'http://online.fliphtml5.com/wmxi/ricm/#p=1',
            'pdf' => 'pdfs/Hymns_of_Praise_Book2016.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 4,
            'title' => 'Contemporary Issues2019',
            'e_book' => 'https://online.fliphtml5.com/cemiz/uorg/',
            'pdf' => 'pdfs/Contemporary_Issues2019.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 5,
            'title' => 'Church Agape Sessions After The Divine Liturgy',
            'e_book' => 'https://online.fliphtml5.com/hjprp/lusu/',
            'pdf' => 'pdfs/church_agape_sessions_after_the_divine_liturgy.pdf',
        ]);

        DB::table('books')->insert([
            'category_id' => 6,
            'title' => 'Spiritual Subjects',
            'e_book' => 'https://online.fliphtml5.com/aaag/kvxi/',
            'pdf' => 'pdfs/Spiritual_Subjects.pdf',
        ]);
    }
}
