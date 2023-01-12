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

Route::get('/', 'HomeController@index')->name('index');
Route::get('index.html', 'HomeController@index')->name('index.html');
Route::get('curriculum.html', 'HomeController@curriculum')->name('curriculum.html');
Route::get('get-page', 'HomeController@getPage')->name('get-page');
Route::get('spiritual-subjects.html', 'HomeController@spiritualSubjects')->name('spiritual-subjects.html');
Route::get('search.html', 'HomeController@search')->name('search.html');
Route::post('search.html', 'HomeController@postSearch');
Route::get('contact-us.html', 'HomeController@contactUS')->name('contact-us.html');
Route::post('contact-us.html', 'HomeController@postContactUS');
Route::get('about-us.html', 'HomeController@aboutUS')->name('about-us.html');
Route::post('subscribe', 'HomeController@subscribe')->name('subscribe');


Route::group([
    'prefix' => 'admin',
    'namespace' => 'Admin',
], function() {
    Route::group([
        'middleware' => ['guest'],
    ], function() {
        Route::get('login', 'AuthController@getLogin')->name('admin.login');
        Route::post('login', 'AuthController@postLogin');

        Route::get('forgot-password', 'AuthController@getForgot')->name('admin.forgot-password');
        Route::post('forgot-password', 'AuthController@postForgot');

        Route::get('reset-password/{name}', 'AuthController@getReset')->name('admin.reset-password');
        Route::post('reset-password/{name}', 'AuthController@postReset');
    });

    Route::group([
        'middleware' => ['auth'],
    ], function() {
        Route::get('/', 'HomeController@index')->name('admin');

        Route::get('books/{category_id}', 'HomeController@index')->name('admin.books');

        //Route::get('add-book/{category_id}', 'HomeController@getAddBook')->name('admin.add-book');
        //Route::post('add-book/{category_id}', 'HomeController@postAddBook');

        Route::get('update-book/{book_id}', 'HomeController@getUpdateBook')->name('admin.update-book');
        Route::post('update-book/{book_id}', 'HomeController@postUpdateBook');

        Route::post('delete-book', 'HomeController@deleteBook')->name('admin.delete-book');

        Route::get('setting', 'HomeController@getSetting')->name('admin.setting');
        Route::post('setting', 'HomeController@postSetting');

        Route::get('logout', function() {
            Auth::logout();
            return redirect('admin/login');
        })->name('admin.logout');
    });
});
