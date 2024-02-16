@extends('admin.partials.layout')

@section('title', 'Setting')

@section('style')
@endsection

@section('content')
<!-- Content Wrapper. Contains page content -->
<div class="content-wrapper">
    <!-- Content Header (Page header) -->
    <div class="content-header">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-sm-6">
                    <h1 class="m-0 text-dark">Update Setting</h1>
                </div><!-- /.col -->
                <div class="col-sm-6">
                    <ol class="breadcrumb float-sm-right">
                        <li class="breadcrumb-item"><a href="#">Home</a></li>
                        <li class="breadcrumb-item active">Setting</li>
                    </ol>
                </div><!-- /.col -->
            </div><!-- /.row -->
        </div><!-- /.container-fluid -->
    </div>
    <!-- /.content-header -->

    <!-- Main content -->
    <section class="content">

        @include('admin.partials.messages')

        <div class="row">
            <div class="col-12">
                <div class="card">
                    <form action="{{ url()->current() }}" class="form-horizontal" method="POST" enctype="multipart/form-data">
                        @csrf
                        <!-- /.card-header -->
                        <div class="card-body">
                            <div class="form-group">
                                <div class="row">
                                    <label for="email" class="col-sm-2 control-label">Email: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('email') has-error @enderror">
                                        <input type="email" name="email" id="email" class="form-control" placeholder="Email" required
                                            value="{{ old('email', Auth::user()->email) }}">
                                        @error('email')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="password" class="col-sm-2 control-label">Password: </label>

                                    <div class="col-sm-9 @error('password') has-error @enderror">
                                        <input type="password" name="password" id="password" class="form-control" placeholder="Password">
                                        @error('password')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="password_confirmation" class="col-sm-2 control-label">Confirm Password: </label>

                                    <div class="col-sm-9 @error('password_confirmation') has-error @enderror">
                                        <input type="password" name="password_confirmation" id="password_confirmation" class="form-control" placeholder="Confirm Password">
                                        @error('password_confirmation')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /.card-body -->

                        <div class="card-body">
                            <div class="form-group">
                                <div class="row">
                                    <label for="smtp_host" class="col-sm-2 control-label">SMTP Host: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('smtp_host') has-error @enderror">
                                        <input type="text" name="smtp_host" id="smtp_host" class="form-control" placeholder="SMTP Host" required
                                            value="{{ old('smtp_host', $env['smtp_host']) }}">
                                        @error('smtp_host')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="smtp_port" class="col-sm-2 control-label">SMTP Port: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('smtp_port') has-error @enderror">
                                        <input type="number" name="smtp_port" id="smtp_port" class="form-control" placeholder="SMTP Port" required
                                            value="{{ old('smtp_port', $env['smtp_port']) }}">
                                        @error('smtp_port')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="smtp_encryption" class="col-sm-2 control-label">SMTP Encryption: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('smtp_encryption') has-error @enderror">
                                        <input type="text" name="smtp_encryption" id="smtp_encryption" class="form-control" placeholder="SMTP Encryption" required
                                            value="{{ old('smtp_encryption', $env['smtp_encryption']) }}">
                                        @error('smtp_encryption')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="smtp_email" class="col-sm-2 control-label">SMTP Email: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('smtp_email') has-error @enderror">
                                        <input type="email" name="smtp_email" id="smtp_email" class="form-control" placeholder="SMTP Email" required
                                            value="{{ old('smtp_email', $env['smtp_email']) }}">
                                        @error('smtp_email')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="smtp_email_password" class="col-sm-2 control-label">SMTP Email Password: </label>

                                    <div class="col-sm-9 @error('smtp_email_password') has-error @enderror">
                                        <input type="password" name="smtp_email_password" id="smtp_email_password" class="form-control"
                                               placeholder="New password (leave blank if you don't want to change old password"
                                            value="{{ old('smtp_email_password') }}">
                                        @error('smtp_email_password')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /.card-body -->

                        <div class="card-body">
                            <div class="form-group">
                                <div class="row">
                                    <label for="contact_email" class="col-sm-2 control-label">Contact Email: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('contact_email') has-error @enderror">
                                        <input type="email" name="contact_email" id="contact_email" class="form-control" placeholder="Contact Email" required
                                            value="{{ old('contact_email', $setting['contact_email'] ?? '') }}">
                                        @error('contact_email')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="video_tutorial" class="col-sm-2 control-label">Video Tutorial Link: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('video_tutorial') has-error @enderror">
                                        <input type="text" name="video_tutorial" id="video_tutorial" class="form-control" placeholder="Video Tutorial Link" required
                                            value="{{ old('video_tutorial', $setting['video_tutorial'] ?? '') }}">
                                        @error('video_tutorial')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="twitter_link" class="col-sm-2 control-label">Twitter Link:</label>

                                    <div class="col-sm-9 @error('twitter_link') has-error @enderror">
                                        <input type="url" name="twitter_link" id="twitter_link" class="form-control" placeholder="Twitter Link"
                                            value="{{ old('twitter_link', $setting['twitter_link'] ?? '') }}">
                                        @error('twitter_link')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="facebook_link" class="col-sm-2 control-label">Facebook Link:</label>

                                    <div class="col-sm-9 @error('facebook_link') has-error @enderror">
                                        <input type="url" name="facebook_link" id="facebook_link" class="form-control" placeholder="Facebook Link"
                                            value="{{ old('facebook_link', $setting['facebook_link'] ?? '') }}">
                                        @error('facebook_link')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="instagram_link" class="col-sm-2 control-label">Instagram Link:</label>

                                    <div class="col-sm-9 @error('instagram_link') has-error @enderror">
                                        <input type="url" name="instagram_link" id="instagram_link" class="form-control" placeholder="Instagram Link"
                                            value="{{ old('instagram_link', $setting['instagram_link'] ?? '') }}">
                                        @error('instagram_link')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /.card-body -->

                        <div class="card-body">
                            <div class="form-group">
                                <div class="row">
                                    <label for="google_play_link" class="col-sm-2 control-label">Google Play:</label>

                                    <div class="col-sm-9 @error('google_play_link') has-error @enderror">
                                        <input type="url" name="google_play_link" id="google_play_link" class="form-control" placeholder="Google Play"
                                            value="{{ old('google_play_link', $setting['google_play_link'] ?? '') }}">
                                        @error('google_play_link')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="app_store_link" class="col-sm-2 control-label">App Store:</label>

                                    <div class="col-sm-9 @error('app_store_link') has-error @enderror">
                                        <input type="url" name="app_store_link" id="app_store_link" class="form-control" placeholder="App Store"
                                            value="{{ old('app_store_link', $setting['app_store_link'] ?? '') }}">
                                        @error('app_store_link')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /.card-body -->

                        <div class="card-footer">
                            <button type="submit" class="btn btn-primary mr-2">Save</button>
                            <a href="{{ route('admin') }}" class="btn btn-danger mr-2">Cancel</a>
                        </div>
                        <!-- /.card-footer -->
                    </form>
                </div>
                <!-- /.card -->
            </div>
            <!-- /.col -->
        </div>
        <!-- /.row -->
    </section>
    <!-- /.content -->
</div>
<!-- /.content-wrapper -->
@endsection

@section('script')
@endsection
