@extends('admin.auth.layout')

@section('title', 'Not found')

@section('content')
    <div class="login-logo">
        <b>Forgot Password</b>
    </div>
    <div class="alert text-danger text-center">
        Your reset password request was invalid.
    </div>
    <a href="{{ route('admin.login') }}" class="btn btn-danger btn-block btn-flat">Back to login</a>
@endsection