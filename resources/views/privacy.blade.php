@extends('layouts')

@section('SEO')
    <title>Privacy Policy - CopticSSC.org</title>

    <meta name="description" content=""/>
    <meta name="keywords" content=""/>

    <meta property="og:url" content="https://copticssc.org/privacy"/>
    <meta property="og:title" content="Privacy Policy"/>
    <meta property="og:description" content="Privacy Policy"/>
@endsection

@section('page-title')
    <h1 class="page-title text-uppercase">
        Privacy Policy
    </h1>
    <p class="m-0">Updated: {{ date('F d, Y', strtotime($setting['privacy_updated'])) }}</p>
@endsection

@section('content')
    <div class="first-section">
        <div class="container py-5">
            <div class="row pt-5">
                <div class="col-12 text-muted text-natural">
                    <p class="m-0">{!! $setting['privacy'] !!}</p>
                </div>
            </div>
        </div>
    </div>
@endsection

@section('style')
    <style>
        .text-natural {
            white-space: pre-wrap;
        }
    </style>
@endsection

@section('script')
@endsection
