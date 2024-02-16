@extends('layouts')

@section('SEO')
    <title>Coptic Orthodox Sunday School Curriculum - CopticSSC.org</title>

    <meta name="description" content="The official page of the Coptic Orthodox Sunday School Curriculum by Father Rueiss Awad of St. George and St. Rueiss Coptic Orthodox"/>
    <meta name="keywords" content="Sunday School, Coptic Orthodox, Father Rueiss Awad, Toronto Church"/>

    <meta property="og:url" content="https://copticssc.org/curriculum.html"/>
    <meta property="og:title" content="Coptic Orthodox Sunday School Curriculum"/>
    <meta property="og:description" content="The official page of the Coptic Orthodox Sunday School Curriculum by Father Rueiss Awad of St. George and St. Rueiss Coptic Orthodox"/>
    <meta property="og:image" content="{{ asset('public/assets/frontend/images/curriculum-img.png') }}"/>
@endsection

@section('page-title')
    <h1 class="page-title text-uppercase">
        Curriculum
    </h1>
    <div class="position-relative mt-4">
        @include('partials.app-links')
    </div>
@endsection

@section('content')
    <div class="first-section">
        <div class="container">
            <div class="row pt-5">
                <div class="offset-lg-2 col-lg-8 text-muted text-center">
                    The official page of the Coptic Orthodox Sunday School Curriculum, by Father Rueiss Awad
                    of St. George and St. Rueiss Coptic Orthodox Church, Toronto, Ontario, Canada.
                    Your leading resource for English Sunday school curriculum for Coptic children and youth!
                </div>
            </div>
            <div class="row pt-3">
                <div class="col-12 page-title text-warning text-center">
                    <h4>Select the year you want to review and on which page you want to open the book</h4>
                </div>
            </div>
            <div class="row pt-2">
                <div class="col-12 text-danger text-center">
                    <label class="mr-4">Open Book on</label>
                    <label class="form-check-label mr-4" for="cover-page">
                        <input type="radio" id="cover-page" class="form-check-input" name="page" value="cover" checked> Cover Page or
                    </label>
                    <br class="d-block d-md-none">
                    <label class="form-check-label mr-2" for="curriculum-page">
                        <input type="radio" id="curriculum-page" class="form-check-input" name="page" value="curriculum"> Curriculum Page For Year
                    </label>
                    <br class="d-block d-sm-none">
                    <input type="text" id="year" value="{{ date('Y') }}">
                </div>
            </div>
            <div class="row text-center pt-2">
                <div class="col-12 page-title text-warning">
                    <h4>...then, click on the desired PDF book below to open</h4>
                    <h5>(search function works with pdf only)</h5>
                </div>
                <div class="col-sm-11 col-md-10 col-lg-9">
                    <img src="{{ asset('public/assets/frontend/images/arrow-down.png') }}" alt="" style="width: auto; height: 65px; position: absolute; right: 0; top: -30px;">
                </div>
            </div>
            <div class="row py-5">
                <div class="col-lg-5 pt-2">
                    <label class="d-block page-title text-danger">Sunday School Curriculum</label>
                    <div class="row">
                        <div class="col-sm-6">
                            <h5 class="my-3">E-Book</h5>
                            @foreach ($books[1] as $book)
                                @if (!empty($book['e_book']))
                                    <a href="{{ $book['e_book'] }}" class="d-block text-danger py-1" target="_blank">
                                        {{ count($books[1]) == 1 ? 'E-Book' : $book['title'] }}
                                    </a>
                                @else
                                    <a href="#" class="d-block py-1">&nbsp;</a>
                                @endif
                            @endforeach
                        </div>
                        <div class="col-sm-6">
                            <h5 class="my-3">PDF</h5>
                            @foreach ($books[1] as $book)
                                @if (!empty($book['pdf']) && file_exists(public_path('uploads/'.$book['pdf'])))
                                    <a href="javascript:void(0);" data-href="{{ asset('public/uploads/'.$book['pdf']) }}" data-id="{{ $book['id'] }}"
                                       class="d-block text-danger py-1 pdf-book">
                                        {{ count($books[1]) == 1 ? 'PDF' : $book['title'] }}
                                    </a>
                                @else
                                    <a href="#" class="d-block py-1">&nbsp;</a>
                                @endif
                            @endforeach
                        </div>
                    </div>
                </div>
                <div class="col-lg-7 pt-2">
                    <div class="row">
                        <div class="col-sm-6">
                            <label class="d-block page-title text-danger">Servant's Prep Curriculum</label>
                            @if (count($books[2]) > 1)
                                <h5 class="my-1">E-Book | PDF</h5>
                            @endif
                            @foreach ($books[2] as $book)
                                <h5 class="my-1">
                                    @if (!empty($book['e_book']))
                                        <a href="{{ $book['e_book'] }}" target="_blank">
                                            {{ count($books[2]) == 1 ? 'E-Book' : $book['title'] }}
                                        </a>
                                    @else
                                        <a href="#" style="display: inline-block; width: 71px;">&nbsp;</a></a>
                                    @endif |
                                    @if (!empty($book['pdf']) && file_exists(public_path('uploads/'.$book['pdf'])))
                                        <a href="javascript:void(0);" data-href="{{ asset('public/uploads/'.$book['pdf']) }}" data-id="{{ $book['id'] }}"
                                           class="pdf-book">
                                            {{ count($books[2]) == 1 ? 'PDF' : $book['title'] }}
                                        </a>
                                    @endif
                                </h5>
                            @endforeach
                            <label class="d-block page-title text-danger">Hymns of Praise Book</label>
                            @if (count($books[3]) > 1)
                                <h5 class="my-1">E-Book | PDF</h5>
                            @endif
                            @foreach ($books[3] as $book)
                                <h5 class="my-1">
                                    @if (!empty($book['e_book']))
                                        <a href="{{ $book['e_book'] }}" target="_blank">
                                            {{ count($books[3]) == 1 ? 'E-Book' : $book['title'] }}
                                        </a>
                                    @else
                                        <a href="#" style="display: inline-block; width: 71px;">&nbsp;</a>
                                    @endif |
                                    @if (!empty($book['pdf']) && file_exists(public_path('uploads/'.$book['pdf'])))
                                        <a href="javascript:void(0);" data-href="{{ asset('public/uploads/'.$book['pdf']) }}" data-id="{{ $book['id'] }}"
                                           class="pdf-book">
                                            {{ count($books[3]) == 1 ? 'PDF' : $book['title'] }}
                                        </a>
                                    @endif
                                </h5>
                            @endforeach
                            <label class="d-block page-title text-danger">Patrology</label>
                            @if (count($books[7]) > 1)
                                <h5 class="my-1">E-Book | PDF</h5>
                            @endif
                            @foreach ($books[7] as $book)
                                <h5 class="my-1">
                                    @if (!empty($book['e_book']))
                                        <a href="{{ $book['e_book'] }}" target="_blank">
                                            {{ count($books[7]) == 1 ? 'E-Book' : $book['title'] }}
                                        </a>
                                    @else
                                        <a href="#" style="display: inline-block; width: 71px;">&nbsp;</a>
                                    @endif |
                                    @if (!empty($book['pdf']) && file_exists(public_path('uploads/'.$book['pdf'])))
                                        <a href="javascript:void(0);" data-href="{{ asset('public/uploads/'.$book['pdf']) }}" data-id="{{ $book['id'] }}"
                                           class="pdf-book">
                                            {{ count($books[7]) == 1 ? 'PDF' : $book['title'] }}
                                        </a>
                                    @endif
                                </h5>
                            @endforeach
                        </div>
                        <div class="col-sm-6">
                            <label class="d-block page-title text-danger">Contemporary Issues</label>
                            @if (count($books[4]) > 1)
                                <h5 class="my-1">E-Book | PDF</h5>
                            @endif
                            @foreach ($books[4] as $book)
                                <h5 class="my-1">
                                    @if (!empty($book['e_book']))
                                        <a href="{{ $book['e_book'] }}" target="_blank">
                                            {{ count($books[4]) == 1 ? 'E-Book' : $book['title'] }}
                                        </a>
                                    @else
                                        <a href="#" style="display: inline-block; width: 71px;">&nbsp;</a>
                                    @endif |
                                    @if (!empty($book['pdf']) && file_exists(public_path('uploads/'.$book['pdf'])))
                                        <a href="javascript:void(0);" data-href="{{ asset('public/uploads/'.$book['pdf']) }}" data-id="{{ $book['id'] }}"
                                           class="pdf-book">
                                            {{ count($books[4]) == 1 ? 'PDF' : $book['title'] }}
                                        </a>
                                    @endif
                                </h5>
                            @endforeach
                            <label class="d-block page-title text-danger" style="line-height: 1;">
                                <span style="color: #ff0000;">NEW </span>Church Agape Sessions after the Divine Liturgy
                            </label>
                            @if (count($books[5]) > 1)
                                <h5 class="my-2">E-Book | PDF</h5>
                            @endif
                            @foreach ($books[5] as $book)
                                <h5 class="my-2">
                                    @if (!empty($book['e_book']))
                                        <a href="{{ $book['e_book'] }}" target="_blank">
                                            {{ count($books[5]) == 1 ? 'E-Book' : $book['title'] }}
                                        </a>
                                    @else
                                        <a href="#" style="display: inline-block; width: 71px;">&nbsp;</a>
                                    @endif |
                                    @if (!empty($book['pdf']) && file_exists(public_path('uploads/'.$book['pdf'])))
                                        <a href="javascript:void(0);" data-href="{{ asset('public/uploads/'.$book['pdf']) }}" data-id="{{ $book['id'] }}"
                                           class="pdf-book">
                                            {{ count($books[5]) == 1 ? 'PDF' : $book['title'] }}
                                        </a>
                                    @endif
                                </h5>
                            @endforeach
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-12 text-center">
                            <img class="img-fluid" src="{{ asset('public/assets/frontend/images/curriculum-img.png') }}" alt="">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
@endsection

@section('style')
@endsection

@section('script')
    <script type="text/javascript">
        $(function() {
            $('#year').on('click', function() {
                $('#curriculum-page').prop('checked', true);
            });

            $('.pdf-book').on('click', function() {
                let that = $(this);
                let href = that.data('href');
                if ($('[name=page]:checked').val() == 'curriculum') {
                    let year = $('#year').val();
                    if (year > 2000) {
                        let id = that.data('id');
                        $.ajax({
                            url: '{{ route('get-page') }}',
                            method: 'GET',
                            async: false,
                            data: {
                                book: id,
                                year: year,
                            },
                            success: function(data) {
                                if (data.page > 0) {
                                    let iphone = {{ Browser::isSafari() && (Browser::isMobile() || Browser::isTablet()) ? 'true' : 'false' }};
                                    let safari = {{ Browser::isSafari() ? 'true' : 'false' }};
                                    if (safari && navigator.maxTouchPoints > 0) iphone = true;
                                    href += (iphone ? '#page' : '#page=') + data.page;
                                }
                            },
                            error: function(data) {
                            }
                        });
                        openURL(href);
                    } else {
                        alert('Please input year');
                        $('#year').focus();
                    }
                } else {
                    openURL(href);
                }
            });
        });

        function openURL(url) {
            $('<a href="'+ url +'" target="_blank"></a>')[0].click();
            //window.location.assign(url);
            //window.open(url);
        }
    </script>
@endsection
