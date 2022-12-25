@extends('admin.auth.layout')

@section('title', 'Log in')

@section('content')
    <div class="login-logo">
        <b>Reset Password</b>
    </div>
    <!-- /.login-logo -->
    <div class="card">
        <div class="card-body login-card-body">
            <p class="login-box-msg">Enter your new password.</p>

            <form action="{{ url()->current() }}" method="post">
                {!! csrf_field() !!}
                @if (session('info_message'))
                    <div class="alert alert-info">
                        {{ session('info_message') }}
                    </div>
                @endif
                @if (session('error_message'))
                    <div class="alert alert-danger">
                        {{ session('error_message') }}
                    </div>
                @endif
                <div class="input-group mb-3 @if ($errors->has('password')) has-error @endif">
                    <input type="password" name="password" class="form-control" placeholder="Password" required>
                    <div class="input-group-append input-group-text">
                        <span class="fas fa-lock"></span>
                    </div>
                    @if ($errors->has('password'))<span class="w-100 ml-2 small error">{{ $errors->first('password') }}</span>@endif
                </div>
                <div class="input-group mb-3 @if ($errors->has('password_confirmation')) has-error @endif">
                    <input type="password" name="password_confirmation" class="form-control" placeholder="Confirm Password" required>
                    <div class="input-group-append input-group-text">
                        <span class="fas fa-lock"></span>
                    </div>
                    @if ($errors->has('password_confirmation'))<span class="w-100 ml-2 small error">{{ $errors->first('password_confirmation') }}</span>@endif
                </div>
                <div class="row">
                    <div class="col-4">
                        <a href="{{ route('admin.login') }}" class="btn btn-danger btn-block btn-flat">Back</a>
                    </div>
                    <div class="col-4"></div>
                    <!-- /.col -->
                    <div class="col-4">
                        <button type="submit" class="btn btn-primary btn-block btn-flat">Submit</button>
                    </div>
                    <!-- /.col -->
                </div>
            </form>
        </div>
        <!-- /.login-card-body -->
    </div>
@endsection