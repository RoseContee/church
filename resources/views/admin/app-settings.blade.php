@extends('admin.partials.layout')

@section('title', 'APP Setting')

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
                    <h1 class="m-0 text-dark">Update APP Setting</h1>
                </div><!-- /.col -->
                <div class="col-sm-6">
                    <ol class="breadcrumb float-sm-right">
                        <li class="breadcrumb-item"><a href="#">Home</a></li>
                        <li class="breadcrumb-item active">APP Setting</li>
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
                                @if (auth()->user()->role)
                                    <div class="row">
                                        <label for="app_version" class="col-sm-2 control-label">APP Version: <span class="required">*</span></label>

                                        <div class="col-sm-9 @error('app_version') has-error @enderror">
                                            <input type="text" name="app_version" id="app_version" class="form-control" placeholder="APP VERSION" required
                                                value="{{ old('app_version', $setting['app_version']) }}">
                                            @error('app_version')
                                                <span class="w-100 ml-2 small error">{{ $message }}</span>
                                            @enderror
                                        </div>
                                    </div>

                                    <div class="row">
                                        <label for="app_developer" class="col-sm-2 control-label">APP Developer: <span class="required">*</span></label>

                                        <div class="col-sm-9 @error('app_developer') has-error @enderror">
                                            <textarea id="app_developer" name="app_developer" class="form-control" placeholder="APP DEVELOPER" required
                                                  rows="5">{{ old('app_developer', $setting['app_developer']) }}</textarea>
                                            @error('app_developer')
                                                <span class="w-100 ml-2 small error">{{ $message }}</span>
                                            @enderror
                                        </div>
                                    </div>
                                @endif

                                <div class="row">
                                    <label for="about" class="col-sm-2 control-label">About us: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('about') has-error @enderror">
                                        <textarea id="about" name="about" class="form-control" placeholder="ABOUT US" required
                                            rows="5">{{ old('about', $setting['about']) }}</textarea>
                                        @error('about')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="about_updated" class="col-sm-2 control-label">About us updated at: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('about_updated') has-error @enderror">
                                        <input type="date" name="about_updated" id="about_updated" class="form-control" placeholder="About updated at" required
                                               value="{{ old('about_updated', $setting['about_updated']) }}">
                                        @error('about_updated')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                @if (auth()->user()->role)
                                    <div class="row">
                                        <label for="contact_us" class="col-sm-2 control-label">Contact Us: <span class="required">*</span></label>

                                        <div class="col-sm-9 @error('contact_us') has-error @enderror">
                                            <textarea id="contact_us" name="contact_us" class="form-control" placeholder="CONTACT US" required
                                                  rows="5">{{ old('contact_us', $setting['contact_us']) }}</textarea>
                                            @error('contact_us')
                                                <span class="w-100 ml-2 small error">{{ $message }}</span>
                                            @enderror
                                        </div>
                                    </div>

                                    <div class="row">
                                        <label for="support" class="col-sm-2 control-label">Support: <span class="required">*</span></label>

                                        <div class="col-sm-9 @error('support') has-error @enderror">
                                            <textarea id="support" name="support" class="form-control" placeholder="SUPPORT" required
                                                  rows="5">{{ old('support', $setting['support']) }}</textarea>
                                            @error('support')
                                                <span class="w-100 ml-2 small error">{{ $message }}</span>
                                            @enderror
                                        </div>
                                    </div>
                                @endif

                                <div class="row">
                                    <label for="terms" class="col-sm-2 control-label">Terms Of Use: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('terms') has-error @enderror">
                                        <textarea id="terms" name="terms" class="form-control" placeholder="TERMS OF USE" required
                                            rows="5">{{ old('terms', $setting['terms']) }}</textarea>
                                        @error('terms')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="terms_updated" class="col-sm-2 control-label">Terms updated at: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('terms_updated') has-error @enderror">
                                        <input type="date" name="terms_updated" id="terms_updated" class="form-control" placeholder="Terms updated at" required
                                               value="{{ old('terms_updated', $setting['terms_updated']) }}">
                                        @error('terms_updated')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="privacy" class="col-sm-2 control-label">Privacy Policy: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('privacy') has-error @enderror">
                                        <textarea id="privacy" name="privacy" class="form-control" placeholder="Privacy Policy" required
                                            rows="5">{{ old('privacy', $setting['privacy']) }}</textarea>
                                        @error('privacy')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="privacy_updated" class="col-sm-2 control-label">Privacy updated at: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('privacy_updated') has-error @enderror">
                                        <input type="date" name="privacy_updated" id="privacy_updated" class="form-control" placeholder="Privacy updated at" required
                                            value="{{ old('privacy_updated', $setting['privacy_updated']) }}">
                                        @error('privacy_updated')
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
