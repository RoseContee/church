@extends('layouts')

@section('SEO')
    <title>CopticSSC.org - Coptic Orthodox Sunday School Curriculum</title>

    <meta name="description" content="Welcome to the official page of the Coptic Sunday School Curriculum"/>
    <meta name="keywords" content="Father Rueiss Awad"/>

    <meta property="og:url" content="https://copticssc.org/"/>
    <meta property="og:title" content="Coptic Orthodox Sunday School Curriculum"/>
    <meta property="og:description" content="Welcome to the official page of the Coptic Sunday School Curriculum"/>
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/photo-frame1.png') }}"/>
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/church.png') }}"/>
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/book.png') }}"/>
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/hand.png') }}"/>
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/pictures.png') }}"/>
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/curriculum.png') }}"/>
@endsection

@section('page-title')
    <h1 class="page-title">
        Coptic Sunday<br>School Curriculum
    </h1>
    <p>By Father Rueiss Awad of St. George & St. Rueiss Coptic Orthodox Church</p>
    <div class="position-relative mt-4">
        <a href="{{ route('curriculum.html') }}" class="btn btn-lg btn-danger m-1" style="width: 120px;">
            Curriculum
        </a>
        <a href="{{ route('search.html') }}" class="btn btn-lg btn-default m-1" style="width: 120px;">
            Search
        </a>

        @include('partials.app-links')
    </div>
@endsection

@section('content')
    <div class="first-section">
        <div class="container py-5">
            <div class="row py-5 text-center text-lg-left">
                <div class="col-lg-6 pt-3">
                    <img class="img-fluid" src="{{ asset('public/assets/frontend/images/photo-frame1.png') }}" alt="">
                </div>
                <div class="col-lg-6 pt-3 text-muted">
                    <h4 class="pt-3 mb-0 text-warning">Welcome to</h4>
                    <h1 class="page-title text-danger">The Coptic <br> Sunday School</h1>
                    <p>Coptic Sunday School Curriculum, by Father Rueiss Awad of St. George and
                        St. Rueiss Coptic Orthodox Church, Toronto, Ontario, Canada. Your leading
                        resource for English Sunday school curriculum for Coptic children and youth!</p>
                    <p>Education involves relaying information, Sunday school is about more than
                        that. It involves a unique opportunity for the Holy Spirit to touch each student
                        as he or she needs Him to through the lessons given by a Sunday school servant
                        who has prayerfully prepared for the class. Each lesson at every grade level in
                        this program has been carefully prepared to cover an important aspect of our children's
                        lives in Christ. These books at your fingertips are a wonderful tool - gathering
                        together writings from our Church’s stores of spiritual wisdom, from centuries
                        past until today - to bring our children to our Lord Jesus Christ.</p>
                    <p>God bless you all my beloved children,</p>
                    <p class="text-danger">- Father Rueiss Awad</p>
                    <a href="{{ route('curriculum.html') }}" class="btn btn-lg btn-danger">Read More</a>
                </div>
            </div>
        </div>
    </div>
    <div class="second-section">
        <div class="container py-5">
            <div class="row pt-5">
                <div class="col-12 text-center">
                    <img class="img-fluid" src="{{ asset('public/assets/frontend/images/mark1.png') }}" alt="">
                    <p class="text-danger mt-3">
                        Psychologically based themes for each age, meeting end of year specific<br>
                        milestones and goals in Scripture, Dogma and Spirituality,<br>
                        Church Rituals and Morals.</p>
                </div>
            </div>
            <div class="row py-5 text-center">
                <div class="col-md-4">
                    <img class="img-fluid" src="{{ asset('public/assets/frontend/images/church.png') }}" alt="">
                    <h5 class="page-title text-danger my-3">Church<br>Calendar Based</h5>
                    {{-- <p class="text-muted small">Lorem ipsum dolor sit amet, consectetuer adipiscing elit,
					sed diam nonummy nibh euismod tincidunt ut laoreet dolore aliquam erat volutpat.</p> --}}
                </div>
                <div class="col-md-4">
                    <img class="img-fluid pt-3" src="{{ asset('public/assets/frontend/images/book.png') }}" alt="">
                    <h5 class="page-title text-danger my-3">Patrology Based<br>&nbsp;</h5>
                    {{-- <p class="text-muted small">Lorem ipsum dolor sit amet, consectetuer adipiscing elit,
					sed diam nonummy nibh euismod tincidunt ut laoreet dolore aliquam erat volutpat.</p> --}}
                </div>
                <div class="col-md-4">
                    <img class="img-fluid" src="{{ asset('public/assets/frontend/images/hand.png') }}" alt="">
                    <h5 class="page-title text-danger my-3">Practical &<br>Contemporary Based</h5>
                    {{-- <p class="text-muted small">Lorem ipsum dolor sit amet, consectetuer adipiscing elit,
					sed diam nonummy nibh euismod tincidunt ut laoreet dolore aliquam erat volutpat.</p> --}}
                </div>
            </div>
        </div>
    </div>
    <div class="third-section">
        <div class="container py-5">
            <div class="row pt-5 text-center text-lg-left">
                <div class="col-lg-6">
                    <img class="img-fluid" src="{{ asset('public/assets/frontend/images/mark2.png') }}" alt="">
                    <h1 class="page-title text-danger">Spiritual Subjects</h1>
                    <p class="text-muted small">It gives me a great blessing to present to our Coptic
                        Orthodox Churches in the Land of Immigration a collection of Spiritual Subjects.
                        With the help of the Lord, I have written these subjects over a long period of time
                        using plenty of the Coptic Orthodox resources available to me.</p>
                    <p class="text-muted small">Spiritual life is the most important aspect to study regardless
                        of the subjects that are being studied. The real problem in the life of anyone
                        is being separated from God.</p>
                    <a href="{{ route('curriculum.html') }}" class="btn btn-lg btn-danger">Read More</a>
                </div>
                <div class="col-lg-6 pt-3 pt-lg-0">
                    <img class="img-fluid" src="{{ asset('public/assets/frontend/images/pictures.png') }}" alt="">
                </div>
            </div>
            <div class="row pt-5 text-center">
                <div class="col-12">
                    <img class="img-fluid" src="{{ asset('public/assets/frontend/images/mark1.png') }}" alt="">
                    <h1 class="page-title text-warning my-3">Curriculum</h1>
                </div>
            </div>
            <div class="row pt-4 text-center">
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
    </div>
@endsection

@section('style')
@endsection

@section('script')
@endsection
