<?php

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SettingsTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $now = now();
        DB::table('settings')->insert([
            'meta_key' => 'contact_email',
            'meta_value' => 'copticssc@gmail.com',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'video_tutorial',
            'meta_value' => 'https://www.youtube.com/watch?v=C9yWsXjMMy8',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'twitter_link',
            'meta_value' => 'https://twitter.com',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'facebook_link',
            'meta_value' => 'https://facebook.com',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'instagram_link',
            'meta_value' => 'https://instagram.com',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'app_version',
            'meta_value' => 'CPSSC V1.0',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'app_developer',
            'meta_value' => 'ECCENTRIC BUSINESS INTELLIGENCE',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'about',
            'meta_value' => '',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'about_updated',
            'meta_value' => '',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'terms',
            'meta_value' => '',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'terms_updated',
            'meta_value' => '',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'books_update',
            'meta_value' => '2023-01-01 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'curriculums_update',
            'meta_value' => '2023-01-01 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'years_update',
            'meta_value' => '2023-01-01 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'coloring_update',
            'meta_value' => '2023-01-01 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'songs_update',
            'meta_value' => '2023-01-01 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'videos_update',
            'meta_value' => '2023-01-01 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'sermonettes_update',
            'meta_value' => '2023-01-01 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
    }
}
