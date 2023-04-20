@extends('layouts')

@section('SEO')
    <title>Spiritual Subjects - CopticSSC.org</title>

    <meta name="description" content=""/>
    <meta name="keywords" content="Spiritual Subjects, Coptic Orthodox,"/>

    <meta property="og:url" content="https://copticssc.org/spiritual-subjects.html"/>
    <meta property="og:title" content="Spiritual Subjects"/>
    <meta property="og:description" content="It gives me a great blessing to present to our Coptic Orthodox Churches in the Land of Immigration a collection of Spiritual Subjects . With the help of the Lord, I have written these subjects over a..."/>
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/father-rueiss-awad.png') }}"/>
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/pictures.png') }}"/>
@endsection

@section('page-title')
    <h1 class="page-title text-uppercase">
        Spiritual Subjects
    </h1>
@endsection

@section('content')
    <div class="first-section">
        <div class="container">
            <div class="row py-5">
                <div class="col-12">
                    <span class="float-md-left mr-md-2 mb-md-2" style="max-width: 350px;">
                        <img class="img-fluid border mb-2 mb-md-0" src="{{ asset('public/assets/frontend/images/father-rueiss-awad.png') }}" alt="Father Rueiss Awad">
                    </span>
                    <div class="text-muted">
                        <p>It gives me a great blessing to present to our Coptic Orthodox Churches in the Land of
                            Immigration a collection of Spiritual Subjects. With the help of the Lord,
                            I have written these subjects over a long period of time using plenty of the Coptic
                            Orthodox resources available to me. Spiritual life is the most important aspect to
                            study regardless of the subjects that are being studied.</p>
                        <p>The real problem in the life of anyone is being separated from God.
                            All the rest of the problems are of direct result of this separation.
                            If the person returned to God he or she will live in peace.
                            This is why we must always search for the spiritual benefit as it
                            affects everything in our life, in heaven, and on earth.</p>
                        <p>"Again, the kingdom of heaven is like treasure hidden in a field, which a man
                            found and hid; and for joy over it he goes and sells all that he has and buys
                            that field." Matthew 13:44</p>
                        <p>This collection of spiritual subjects can be used at various levels covering subjects
                            for High School students, University students, and Graduates. Applications will differ
                            from one group to another.</p>
                        <p>We present these materials for the glory of God's name and to maintain the teachings
                            of our Coptic Orthodox Church from generation to generation. Please pray for the Lord
                            to bless the entire world and to help all the young generations, along with us,
                            to grow in the fear of God.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="third-section">
        <div class="container py-5">
            <div class="row text-center text-lg-left">
                <div class="col-lg-6 pt-4">
                    <div class="d-none d-lg-block py-5"></div>
                    <img class="img-fluid" src="{{ asset('public/assets/frontend/images/mark2.png') }}" alt="">
                    <h1 class="page-title text-danger my-3">Spiritual Subjects</h1>
                    @if (!empty($book['pdf']) && file_exists(public_path('uploads/'.$book['pdf'])))
                    <div class="mt-3 icon-button">
                        <a href="{{ asset('public/uploads/'.$book['pdf']) }}" class="btn btn-lg btn-danger" download="Spiritual_Subjects.pdf">
                            <span><img src="{{ asset('public/assets/frontend/images/pdf-icon.png') }}"></span>
                            DOWNLOAD PDF
                        </a>
                    </div>
                    @endif
                    @if (!empty($book['e_book']))
                    <div class="mt-3 icon-button">
                        <a href="{{ $book['e_book'] }}" class="btn btn-lg btn-warning" target="_blank">
                            <span><img src="{{ asset('public/assets/frontend/images/e-book-icon.png') }}"></span>
                            DOWNLOAD E-BOOK
                        </a>
                    </div>
                    @endif
                </div>
                <div class="col-lg-6 pt-3">
                    <img class="img-fluid" src="{{ asset('public/assets/frontend/images/pictures.png') }}" alt="">
                </div>
            </div>
        </div>
    </div>
@endsection

@section('style')
@endsection

@section('script')
@endsection
