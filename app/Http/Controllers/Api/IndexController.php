<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;

class IndexController extends Controller
{
    public function setting(Request $request) {
        $setting = Setting::getSetting([
            'app_version', 'app_developer', 'about', 'about_updated', 'terms', 'terms_updated', 'privacy', 'privacy_updated'
        ]);
        return response()->json([
            'version' => $setting['app_version'] ?? 'CPSSC V1.0',
            'developer' => $setting['app_developer'] ?? 'ECCENTRIC BUSINESS INTELLIGENCE',
            'about' => $setting['about'],
            'about_updated' => $setting['about_updated'] ? date('F j, Y', strtotime($setting['about_updated'])) : '',
            'terms' => $setting['terms'],
            'terms_updated' => $setting['terms_updated'] ? date('F j, Y', strtotime($setting['terms_updated'])) : '',
            'privacy' => $setting['privacy'],
            'privacy_updated' => $setting['privacy_updated'] ? date('F j, Y', strtotime($setting['privacy_updated'])) : '',
        ]);
    }

    public function checker(Request $request) {
        $books_update       = $request['books_update'];
        $curriculums_update = $request['curriculums_update'];
        $years_update       = $request['years_update'];
        $colouring_update    = $request['colouring_update'];
        $songs_update       = $request['songs_update'];
        $videos_update      = $request['videos_update'];
        $sermonettes_update = $request['sermonettes_update'];
        $setting = Setting::getSetting([
            'books_update', 'curriculums_update', 'years_update', 'colouring_update',
            'songs_update', 'videos_update', 'sermonettes_update'
        ]);
        $changes = ''; $n = 0;
        if ($books_update != $setting['books_update']) {
            $changes .= 'books,'; $n++;
        }
        if ($curriculums_update != $setting['curriculums_update']) {
            $changes .= 'curriculums,'; $n++;
        }
        if ($years_update != $setting['years_update']) {
            $changes .= 'years,';
        }
        if ($colouring_update != $setting['colouring_update']) {
            $changes .= 'colouring,'; $n++;
        }
        if ($songs_update != $setting['songs_update']) {
            $changes .= 'songs,'; $n++;
        }
        if ($videos_update != $setting['videos_update']) {
            $changes .= 'videos,'; $n++;
        }
        if ($sermonettes_update != $setting['sermonettes_update']) {
            $changes .= 'sermonettes,'; $n++;
        }
        if ($n >= 3) $changes = 'all';
        return response()->json([
            'changes' => $changes,
        ]);
    }
}
