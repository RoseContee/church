<?php

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class UsersTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('users')->insert([
            'email' => 'copticssc@gmail.com',
            'password' => bcrypt('lovely312'),
            'role' => false,
        ]);

        DB::table('users')->insert([
            'email' => 'super@admin.com',
            'password' => bcrypt('lovely312'),
            'role' => true,
        ]);
    }
}
