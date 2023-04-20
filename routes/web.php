<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/'                      , 'HomeController@index')->name('index');
Route::get('index.html'             , 'HomeController@index')->name('index.html');
Route::get('curriculum.html'        , 'HomeController@curriculum')->name('curriculum.html');
Route::get('get-page'               , 'HomeController@getPage')->name('get-page');
Route::get('spiritual-subjects.html', 'HomeController@spiritualSubjects')->name('spiritual-subjects.html');
Route::get('search.html'            , 'HomeController@search')->name('search.html');
Route::post('search.html'           , 'HomeController@postSearch');
Route::get('contact-us.html'        , 'HomeController@contactUS')->name('contact-us.html');
Route::post('contact-us.html'       , 'HomeController@postContactUS');
Route::get('about-us.html'          , 'HomeController@aboutUS')->name('about-us.html');
Route::post('subscribe'             , 'HomeController@subscribe')->name('subscribe');
Route::get('privacy'                , 'HomeController@privacy')->name('privacy');


Route::group([
    'prefix' => 'admin',
    'namespace' => 'Admin',
], function() {
    Route::group([
        'middleware' => ['guest'],
    ], function() {
        Route::get('login'                  , 'AuthController@getLogin')->name('admin.login');
        Route::post('login'                 , 'AuthController@postLogin');

        Route::get('forgot-password'        , 'AuthController@getForgot')->name('admin.forgot-password');
        Route::post('forgot-password'       , 'AuthController@postForgot');

        Route::get('reset-password/{name}'  , 'AuthController@getReset')->name('admin.reset-password');
        Route::post('reset-password/{name}' , 'AuthController@postReset');
    });

    Route::group([
        'middleware' => ['auth'],
    ], function() {
        Route::get('/', function() {
            return redirect()->route('admin.books.index', 1);
        })->name('admin');

        Route::get('books/{category_id}/list'   , 'BooksController@index')->name('admin.books.index');
        Route::get('books/{category_id}/add'    , 'BooksController@create')->name('admin.books.create');
        Route::post('books/{category_id}/add'   , 'BooksController@store');
        Route::get('books/{book_id}/edit'       , 'BooksController@edit')->name('admin.books.edit');
        Route::post('books/{book_id}/edit'      , 'BooksController@update');

        Route::get('years/download'             , 'YearsController@download')->name('admin.years.download');
        Route::get('years/upload'               , 'YearsController@uploadForm')->name('admin.years.upload');
        Route::post('years/upload'              , 'YearsController@upload');

        Route::get('colouring/download'         , 'ColouringController@download')->name('admin.colouring.download');
        Route::get('colouring/upload'           , 'ColouringController@uploadForm')->name('admin.colouring.upload');
        Route::post('colouring/upload'          , 'ColouringController@upload');

        Route::get('songs/download'             , 'SongsController@download')->name('admin.songs.download');
        Route::get('songs/upload'               , 'SongsController@uploadForm')->name('admin.songs.upload');
        Route::post('songs/upload'              , 'SongsController@upload');

        Route::get('videos/download'            , 'VideosController@download')->name('admin.videos.download');
        Route::get('videos/upload'              , 'VideosController@uploadForm')->name('admin.videos.upload');
        Route::post('videos/upload'             , 'VideosController@upload');

        Route::get('sermonettes/download'       , 'SermonettesController@download')->name('admin.sermonettes.download');
        Route::get('sermonettes/upload'         , 'SermonettesController@uploadForm')->name('admin.sermonettes.upload');
        Route::post('sermonettes/upload'        , 'SermonettesController@upload');

        Route::resources([
            'years'         => 'YearsController',
            'colouring'     => 'ColouringController',
            'songs'         => 'SongsController',
            'videos'        => 'VideosController',
            'sermonettes'   => 'SermonettesController',
        ], [
            'as' => 'admin'
        ]);

        Route::get('settings'       , 'HomeController@getSettings')->name('admin.settings');
        Route::post('settings'      , 'HomeController@postSettings');

        Route::get('app-settings'   , 'HomeController@getAppSettings')->name('admin.app-settings');
        Route::post('app-settings'  , 'HomeController@postAppSettings');

        Route::get('logout', function() {
            Auth::logout();
            return redirect('admin/login');
        })->name('admin.logout');
    });
});
