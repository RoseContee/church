<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::group([
    'namespace' => 'Api',
], function() {
    Route::get('setting', 'IndexController@setting');
    Route::get('checker', 'IndexController@checker');
    Route::group([
        'prefix' => 'download',
    ], function() {
        Route::get('all'        , 'DownloadController@all');
        Route::get('books'      , 'DownloadController@books');
        Route::get('curriculums', 'DownloadController@curriculums');
        Route::get('years'      , 'DownloadController@years');
        Route::get('colouring'  , 'DownloadController@colouring');
        Route::get('songs'      , 'DownloadController@songs');
        Route::get('videos'     , 'DownloadController@videos');
        Route::get('sermonettes', 'DownloadController@sermonettes');
    });
});
