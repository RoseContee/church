<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\ForgotPassword;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    public function getLogin() {
        return view('admin.auth.login');
    }

    public function postLogin(Request $request) {
        $rule = [
            'email' => ['required', 'email'],
            'password' => ['required'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation');
        }
        if (Auth::attempt($request->only('email', 'password'))) {
            return redirect()->route('admin');
        }
        return back()->withInput()->with('error_message', 'Invalid credentials');
    }

    public function getForgot() {
        return view('admin.auth.forgot-password');
    }

    public function postForgot(Request $request) {
        $rule = [
            'email' => ['required', 'email'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Please enter your email');
        }
        $email = $request['email'];
        $user = User::where('email', $email)->first();
        if (empty($user)) {
            return back()->withInput()->with('error_message', 'Email does not exist');
        }
        try {
            $link = $email.'|'.date('Y-m-d H:i:s');
            $data = [
                'link' => encrypt($link),
            ];
            Mail::to($email)->send(new ForgotPassword($data));
        } catch(\Exception $exception) {
            //return back()->withInput()->with('error_message', $exception->getMessage());
            return back()->withInput()->with('error_message', 'Sorry! Some went wrong. Please try again.');
        }
        return back()->with('info_message', 'We sent rest link to your email. Please check your inbox.');
    }

    public function getReset($name) {
        $link = decrypt($name);
        $data = explode('|', $link);
        if (count($data) != 2) {
            return view('admin.auth.not-found');
        }
        $email = $data[0];
        $date = $data[1];
        $user = User::where('email', $email)->first();
        if (empty($user)) {
            return view('admin.auth.not-found');
        }
        if (now()->diffInSeconds(new Carbon($date)) > 15 * 60) {
            return view('admin.auth.not-found');
        }
        return view('admin.auth.reset-password');
    }

    public function postReset(Request $request, $name) {
        $link = decrypt($name);
        $data = explode('|', $link);
        if (count($data) != 2) {
            return view('admin.auth.not-found');
        }
        $email = $data[0];
        $user = User::where('email', $email)->first();
        if (empty($user)) {
            return view('admin.auth.not-found');
        }
        $rule = [
            'password' => ['required', 'confirmed'],
        ];
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->with('error_message', 'Password does not match.');
        }
        $user['password'] = bcrypt($request['password']);
        $user->save();
        return redirect()->route('admin.login')->with('info_message', 'Your password has been reset successfully.');
    }
}
