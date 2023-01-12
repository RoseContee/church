<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\View;
use Illuminate\Validation\Rule;

class HomeController extends Controller
{
    public function __construct() {
        View::share('menu', 'Settings');
    }

    public function getSettings() {
        $env_path = base_path('.env');
        $content = file_get_contents($env_path);
        $env = [];
        preg_match('/^MAIL_HOST=([^\s]*)/mi', $content, $matches);
        $env['smtp_host'] = $matches[1];
        preg_match('/^MAIL_PORT=([^\s]*)/mi', $content, $matches);
        $env['smtp_port'] = $matches[1];
        preg_match('/^MAIL_USERNAME=([^\s]*)/mi', $content, $matches);
        $env['smtp_email'] = $matches[1];
        preg_match('/^MAIL_ENCRYPTION=([^\s]*)/mi', $content, $matches);
        $env['smtp_encryption'] = $matches[1];

        return view('admin.settings')->with([
            'env' => $env,
        ]);
    }

    public function postSettings(Request $request) {
        $rule = [
            'email' => ['required', 'email'],
            'smtp_host' => ['required'],
            'smtp_port' => ['required', 'numeric'],
            'smtp_encryption' => ['required', Rule::in(['ssl', 'tls'])],
            'smtp_email' => ['required', 'email'],
            'contact_email' => ['required', 'email'],
            'video_tutorial' => ['required', 'url'],
        ];
        if ($request['password'] || $request['password_confirmation']) {
            $rule['password'] = ['required', 'confirmed'];
        }
        if ($request['twitter_link']) $rule['twitter_link'] = 'url';
        if ($request['facebook_link']) $rule['facebook_link'] = 'url';
        if ($request['instagram_link']) $rule['instagram_link'] = 'url';
        $validator = Validator::make($request->all(), $rule);
        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput()->with('error_message', 'Make sure all validation');
        }
        $user = User::find(Auth::id());
        $user['email'] = $request['email'];
        if ($request['password']) $user['password'] = bcrypt($request['password']);
        $user->save();

        Setting::saveSetting([
            'contact_email' => $request['contact_email'],
            'video_tutorial' => $request['video_tutorial'],
            'twitter_link' => $request['twitter_link'],
            'facebook_link' => $request['facebook_link'],
            'instagram_link' => $request['instagram_link'],
        ]);

        $env_path = base_path('.env');
        $env = file_get_contents($env_path);
        $env = preg_replace('/MAIL_HOST=.*\s/', "MAIL_HOST=".$request['smtp_host']."\n", $env);
        $env = preg_replace('/MAIL_PORT=.*\s/', "MAIL_PORT=".$request['smtp_port']."\n", $env);
        $env = preg_replace('/MAIL_ENCRYPTION=.*\s/', "MAIL_ENCRYPTION=".$request['smtp_encryption']."\n", $env);
        $env = preg_replace('/MAIL_USERNAME=.*\s/', "MAIL_USERNAME=".$request['smtp_email']."\n", $env);
        if (!empty($request['smtp_email_password'])) {
            $env = preg_replace('/MAIL_PASSWORD=.*\s/', "MAIL_PASSWORD=".$request['smtp_email_password']."\n", $env);
        }
        file_put_contents($env_path, $env);

        return back()->with('info_message', 'Successfully updated');
    }
}
