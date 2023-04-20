@extends('layouts')

@section('SEO')
    <title>About Us - CopticSSC.org</title>

    <meta name="description" content=""/>
    <meta name="keywords" content=""/>

    <meta property="og:url" content="https://copticssc.org/about-us.html"/>
    <meta property="og:title" content="About Us"/>
    <meta property="og:description" content="His Holiness the late Thrice Pope Shenouda asked Dr. Mahfouz Awad, currently known as Fr. Rueiss Awad, to start a new church in the heart of Toronto. He asked him to build the largest possible..."/>
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/father.png') }}" />
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/church-picture.png') }}" />
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/curriculum.png') }}" />
@endsection

@section('page-title')
    <h1 class="page-title text-uppercase">
        About Us
    </h1>
@endsection

@section('content')
    <div class="first-section">
        <div class="container py-5">
            <div class="row pt-5 text-center">
                <div class="col-12">
                    <h2 class="page-title text-warning">ABOUT</h2>
                </div>
                <div class="col-12 mt-3">
                    <h2 class="text-danger">St. George & St. Rueiss Coptic Orthodox Church<br>Toronto, ON., Canada</h2>
                </div>
                <div class="col-12 mt-3">
                    <img class="img-fluid" src="{{ asset('public/assets/frontend/images/father.png') }}" alt="">
                </div>
                <div class="offset-lg-2 col-lg-8 mt-4 text-muted">
                    His Holiness the late Thrice Pope Shenouda asked Dr. Mahfouz Awad,
                    currently known as Fr. Rueiss Awad, to start a new church in the heart
                    of Toronto. He asked him to build the largest possible Church, and to
                    finish it from within gradually. Mahfouz proposed the name of "St.
                    George & St. Rueiss" for the new church. Pope Shenouda agreed to
                    this name at the Papal Residence in Anba Rueiss Abassya Cairo, on
                    Thursday June 15, 1989.
                </div>
            </div>
        </div>
    </div>
    <div class="second-section">
        <div class="container py-5">
            <div class="row">
                <div class="col-md-7">
                    <img class="img-fluid" src="{{ asset('public/assets/frontend/images/church-picture.png') }}" alt="Church">
                </div>
                <div class="col-md-5 text-muted pt-0 pt-lg-5">
                    <p class="pt-0 pt-xl-5">Mahfouz was ordained and became Father Rueiss on the Feast of the Pentecost
                        on Sunday June 18, 1989.The newly ordained priest has to spend 40 days after
                        his ordination in a monastery. Father Rueiss went to the monastery of Anba
                        Bishoy in Wadi Elnatron, Egypt.</p>
                    <p>His return to Toronto was on Sunday August 6, 1989, and he was received at St.
                        Mark Church in Scarborough. His first Divine Liturgy was at St. Mark on Sunday
                        August 13, 1989.</p>
                </div>
            </div>
        </div>
    </div>
    <div class="container py-5 text-center">
        <div class="row">
            <div class="col-12">
                <img class="img-fluid" src="{{ asset('public/assets/frontend/images/mark1.png') }}" alt="">
                <h1 class="page-title text-warning my-3">Curriculum</h1>
            </div>
        </div>
        <div class="row pt-4">
            <div class="col-md-4">
                <img class="img-fluid" src="{{ asset('public/assets/frontend/images/curriculum.png') }}" alt="">
                <a href="{{ route('curriculum.html') }}">
                    <h5 class="page-title text-danger my-3">Sunday<br>School Curriculum</h5>
                </a>
                <p class="text-muted small">The Coptic Orthodox Sunday School Curriculum was created
                    as a tool to help maintain our Orthodox faith.</p>
            </div>
            <div class="col-md-4">
                <img class="img-fluid" src="{{ asset('public/assets/frontend/images/curriculum.png') }}" alt="">
                <a href="{{ route('curriculum.html') }}">
                    <h5 class="page-title text-danger my-3">Servant's<br>Prep Curriculum</h5>
                </a>
                <p class="text-muted small">The Servant’s Preparation Curriculum is a key tool to
                    utilize for all Sunday School teaching.</p>
            </div>
            <div class="col-md-4">
                <img class="img-fluid" src="{{ asset('public/assets/frontend/images/curriculum.png') }}" alt="">
                <a href="{{ route('curriculum.html') }}">
                    <h5 class="page-title text-danger my-3">Contemporary<br>Issues</h5>
                </a>
                <p class="text-muted small">These lessons will educate & equip the servants of Christ
                    to better deal with the practical challenges that our children and youth face today.</p>
            </div>
        </div>
    </div>
@endsection

@section('style')
@endsection

@section('script')
@endsection
