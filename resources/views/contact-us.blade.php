@extends('layouts')

@section('SEO')
    <title>Contact Us - CopticSSC.org</title>

    <meta name="description" content=""/>
    <meta name="keywords" content=""/>

    <meta property="og:url" content="https://copticssc.org/contact-us.html"/>
    <meta property="og:title" content="Contact Us"/>
    <meta property="og:description" content="Mailing Address: 141 Bond Ave, Toronto, ON., Canada M3B 1M1 Phone: +1-416-447-0108 Website: www.stgr.org"/>
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/map.png') }}">
@endsection

@section('page-title')
    <h1 class="page-title text-uppercase">
        Contact Us
    </h1>
@endsection

@section('content')
    <div class="first-section">
        <div class="container">
            <div class="row py-5">
                <div class="col-md-6">
                    <label class="d-block text-danger">
                        For comments, feedback or questions,<br>
                        Please contact Fr. Rueiss Awad directly by filling in this form.
                    </label>
                    @if ($message = session('info_message'))
                        <div class="alert alert-success">{{ $message }}</div>
                    @endif
                    @if ($message = session('error_message'))
                        <div class="alert alert-danger">{{ $message }}</div>
                    @endif
                    <form action="" method="POST" enctype="multipart/form-data" class="text-muted" onsubmit="return validateRecaptcha();">
                        @csrf
                        <div class="form-group">
                            <label for="name">Name:*</label>
                            <input type="text" id="name" name="name" value="{{ old('name') }}" required
                                   class="form-control @if ($errors->has('name')) is-invalid @endif">
                            @if ($errors->has('name'))<label for="name" class="small error">Please enter name.</label>@endif
                        </div>
                        <div class="form-group">
                            <label for="email">Email:*</label>
                            <input type="email" id="email" name="email" value="{{ old('email') }}" required
                                   class="form-control @if ($errors->has('email')) is-invalid @endif">
                            @if ($errors->has('email'))<label for="email" class="small error">Please enter email.</label>@endif
                        </div>
                        <div class="row">
                            <div class="col-sm-6">
                                <div class="form-group">
                                    <label for="city">City:*</label>
                                    <input type="text" id="city" name="city" value="{{ old('city') }}" required
                                           class="form-control @if ($errors->has('city')) is-invalid @endif">
                                    @if ($errors->has('city'))<label for="city" class="small error">Please enter city.</label>@endif
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="form-group">
                                    <label for="country">Country:*</label>
                                    <input type="text" id="country" name="country" value="{{ old('country') }}" required
                                           class="form-control @if ($errors->has('country')) is-invalid @endif">
                                    @if ($errors->has('country'))<label for="country" class="small error">Please enter country.</label>@endif
                                </div>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="feedback">Comments/Feedback/Questions:*</label>
                            <textarea id="feedback" name="feedback" rows="5" required
                                      class="form-control @if ($errors->has('feedback')) is-invalid @endif">{{ old('feedback') }}</textarea>
                            @if ($errors->has('feedback'))<label for="feedback" class="small error">Please enter your comments.</label>@endif
                        </div>
                        <div class="form-group">
                            <div class="g-recaptcha" data-sitekey="6LebNYUcAAAAAG7HFeJrHqWVmNVw10zndkaOjXcG"></div>
                            @if ($errors->has('g-recaptcha-response'))
                                <label class="small error">{{ $errors->first('g-recaptcha-response') }}</label>
                            @endif
                        </div>
                        <div class="form-group">
                            <button type="submit" class="btn btn-lg btn-danger">Submit</button>
                        </div>
                    </form>
                </div>
                <div class="col-md-6">
                    <h1 class="page-title text-danger">Contact Details:</h1>
                    <div class="text-muted">
                        <p>141 Bond Ave, Toronto, ON., Canada M3B 1M1</p>
                        <p>Phone: +1-416-447-0108</p>
                        <p>Website: <a href="https://www.stgr.org/" class="text-danger" target="_blank">www.stgr.org</a></p>
                    </div>
                    {{--<img class="img-fluid" src="{{ asset('public/assets/frontend/images/map.png') }}" alt="">--}}
                    <iframe src="https://maps.google.com/maps?q=St.%20George%20and%20St.%20Rueiss%20Coptic%20Orthodox%20Church,%20Bond%20Avenue,%20North%20York,%20ON,%20Canada&t=&z=13&ie=UTF8&iwloc=&output=embed"
                            frameborder="0" scrolling="no" marginheight="0" marginwidth="0" style="width:100%;height:376px;"></iframe>
                </div>
            </div>
        </div>
    </div>
@endsection

@section('style')
@endsection

@section('script')
    <script type="text/javascript">
        function validateRecaptcha() {
            var response = grecaptcha.getResponse();
            if (response.length === 0) {
                alert('Please accept "I am not a ROBOT"');
                return false;
            } else {
                return true;
            }
        }
    </script>
@endsection
