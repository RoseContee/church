@extends('layouts')

@section('SEO')
    <title>Search Coptic Sunday School Subjects - CopticSSC.org</title>

    <meta name="description" content="Custom search now available."/>
    <meta name="keywords" content=""/>

    <meta property="og:url" content="http://copticssc.org/search.html"/>
    <meta property="og:title" content="Search Coptic Sunday School Subjects"/>
    <meta property="og:description" content="Custom search now available."/>
@endsection

@section('page-title')
    <h1 class="page-title">
        New!<br> Advanced custom search
    </h1>
    <p>Advanced Custom search engine now available for all Sunday School Curriculum.</p>
@endsection

@section('content')
    <?php
    $keyword = $param['keyword'];
    $selected_type = $param['type'];
    $selected_book = $param['book'];
    $selected_books = $param['books'];
    if (empty($selected_books)) $selected_books = [];
    ?>
    <div class="container text-muted">
        <form id="main-search-form" name="searchForm" action="" method="POST">
            <div id="main-search-box">
                <div class="d-flex position-relative">
                    <input type="text" name="keyword" class="form-control search-keyword" data-id="0" id="search-keyword-0" required
                           placeholder="Example 1: St. Mary and Humility. Example 2: Piercing or Tattooing" spellcheck="true"
                           value="{{ old('keyword', $keyword) }}">
                    <img class="search-icon" src="{{ asset('public/assets/frontend/images/search-icon.png') }}" width="24" height="24">
                    <a href="javascript:void(0);" class="search-clear"
                       @if (empty(old('keyword', $keyword))) style="display: none;" @endif>X</a>
                </div>
                <span class="keyword-error error small" style="display: none;">Please input keyword</span>
            </div>
            <div class="search-type position-relative d-flex mt-4 pb-4">
                <label class="mr-3 text-danger">Select Book:</label>
                <div class="form-check mr-3">
                    <label class="form-check-label">
                        <input type="radio" name="type" value="all" class="form-check-input"
                               @if (empty($selected_type) || $selected_type == 'all') checked @endif> All Books
                    </label>
                </div>
                <div class="form-check mr-3">
                    <label class="form-check-label">
                        <input type="radio" name="type" value="one" class="form-check-input"
                               @if ($selected_type == 'one') checked @endif> One Book
                    </label>
                </div>
                <div class="form-check">
                    <label class="form-check-label">
                        <input type="radio" name="type" value="multiple" class="form-check-input"
                               @if ($selected_type == 'multiple') checked @endif> Multiple Books
                    </label>
                </div>
                <div class="button-group">
                    @if (!empty($setting['video_tutorial']))
                        <a href="{{ $setting['video_tutorial'] }}" class="tutorial-button" target="_blank">
                            <img src="{{ asset('public/assets/frontend/images/video-icon.png') }}" alt="Video tutorial">
                        </a>
                    @else
                        <a href="#">&nbsp;</a>
                    @endif
                    <a href="javascript:void(0);" class="pt-2 search-button">
                        <span class="btn btn-lg btn-warning">Search</span>
                    </a>
                </div>
            </div>
            <div id="one-book" class="book-box" @if ($selected_type != 'one') style="display: none;" @endif>
                @for($i = 0; $i < count($books); $i += 2)
                    <div class="book-item">
                        <div class="col-lg-6">
                            <div class="form-check">
                                <label class="form-check-label">
                                    <input type="radio" name="book" value="{{ $books[$i]['id'] }}" class="form-check-input"
                                           @if ($selected_book == $books[$i]['id']) checked @endif> {{ $books[$i]['title'] }}
                                </label>
                            </div>
                        </div>
                        @if (!empty($books[$i + 1]))
                            <div class="col-lg-6">
                                <div class="form-check">
                                    <label class="form-check-label">
                                        <input type="radio" name="book" value="{{ $books[$i + 1]['id'] }}" class="form-check-input"
                                               @if ($selected_book == $books[$i + 1]['id']) checked @endif> {{ $books[$i + 1]['title'] }}
                                    </label>
                                </div>
                            </div>
                        @endif
                    </div>
                @endfor
            </div>
            <div id="multiple-books" class="book-box" @if ($selected_type != 'multiple') style="display: none;" @endif>
                @for($i = 0; $i < count($books); $i += 2)
                    <div class="book-item">
                        <div class="col-lg-6">
                            <div class="form-check">
                                <label class="form-check-label">
                                    <input type="checkbox" name="books[]" value="{{ $books[$i]['id'] }}" class="form-check-input"
                                           @if (in_array($books[$i]['id'], $selected_books)) checked @endif> {{ $books[$i]['title'] }}
                                </label>
                            </div>
                        </div>
                        @if (!empty($books[$i + 1]))
                            <div class="col-lg-6">
                                <div class="form-check">
                                    <label class="form-check-label">
                                        <input type="checkbox" name="books[]" value="{{ $books[$i + 1]['id'] }}" class="form-check-input"
                                               @if (in_array($books[$i + 1]['id'], $selected_books)) checked @endif> {{ $books[$i + 1]['title'] }}
                                    </label>
                                </div>
                            </div>
                        @endif
                    </div>
                @endfor
            </div>
            <span class="book-error error small" style="display: none;">Please select book</span>
            @if (count($suggestions) > 0)
                @foreach ($suggestions as $key => $suggestion)
                    <?php
                    $bound = '=-=-=-=-=-=';
                    $keywords = explode($key, $keyword);
                    for ($i = 1; $i < $keywords; $i++) {
                        if (check_word($keywords[$i - 1], $keywords[$i])) {
                            $keywords[$i - 1] .= $bound.$keywords[$i];
                            unset($keywords[$i]);
                            break;
                        }
                    }
                    $sentence = implode($key, $keywords);
                    ?>
                    <div class="error">
                        Did you mean:
                        @for ($i = 0; $i < count($suggestion); $i++)
                            <a href="javascript:void(0);" class="text-danger suggestion">{{ str_replace($bound, $suggestion[$i], $sentence) }}</a>@if ($i < count($suggestion) - 1)<span class="text-muted">,</span>@endif
                        @endfor
                    </div>
                @endforeach
            @endif
            @if(!empty($results))
                <div id="search-result" class="book-box mt-2">
                    <div id="total-found" class="search-result-item" style="display:none;">
                        <div class="book-title">
                            <h5 id="book-result" class="text-danger">Total 0 paragraph(s) found in 0 book(s).</h5>
                        </div>
                    </div>
                    <?php
                    $open_tag = '*=*=*=*=*='; $close_tag = '=*=*=*=*=*';
                    $key = preg_replace('/\s+/', ' ', $keyword);
                    $keywords = preg_split('/\s+or\s+/i', $key);
                    if (count($keywords) == 1) {
                        $keywords = preg_split('/\s+and\s+/i', $key);
                    }
                    $count = 0; $books = [];
                    ?>
                    @foreach ($results as $result)
                        <?php
                        $paragraph = $result['paragraph'];
                        $array = [];
                        foreach ($keywords as $key) {
                            $key = trim($key);
                            if (in_array($key, $array)) continue;
                            $array[] = $key;
                            $paragraph = highlight_word($paragraph, $key);
                            if (strpos($key, '.') !== false) {
                                $paragraph = highlight_word($paragraph, str_replace('.', '', $key));
                            } else if (preg_match('/(^St\s+|\s+St\s+)/mi', $key)) {
                                $key = preg_replace('/(^St\s+|\s+St\s+)/i', 'St. ', $key);
                                $paragraph = highlight_word($paragraph, $key);
                            }
                        }
                        $count++;
                        if (!in_array($result['book_id'], $books)) $books[] = $result['book_id'];
                        $paragraph = str_ireplace($open_tag, "<span class='highlight'>", $paragraph);
                        $paragraph = str_ireplace($close_tag, "</span>", $paragraph);
                        $book = $result['book'];
                        if (empty($book['pdf'])) $link = '#';
                        else $link = asset('public/uploads/'.$book['pdf']);
                        ?>
                        <div class="search-result-item">
                            <div class="book-title">
                                <h5 class="text-danger">{{ $result['book']['title'] }}</h5>
                                <span><a href="javascript:void(0);" data-href="{{ $link }}" data-page="{{ $result['page'] }}"
                                         target="_blank" class="pdf-book">PDF Page# {{ $result['page'] }}</a></span>
                            </div>
                            <div class="book-content">
                                <div class="col-lg-3 pl-0">
                                    <div class="d-flex py-1">
                                        <div class="col-4 pl-0">
                                            <label class="text-danger">Chapter:</label>
                                        </div>
                                        <div class="col-8" style="word-break: break-word">{{ $result['chapter'] }}</div>
                                    </div>
                                    <div class="d-flex py-1">
                                        <div class="col-4 pl-0">
                                            <label class="text-danger">Section:</label>
                                        </div>
                                        <div class="col-8" style="word-break: break-word">{{ $result['section'] }}</div>
                                    </div>
                                    <div class="d-flex py-1">
                                        <div class="col-4 pl-0">
                                            <label class="text-danger">Page#:</label>
                                        </div>
                                        <div class="col-8">{{ $result['real_page'] }}</div>
                                    </div>
                                </div>
                                <div class="col-lg-8 py-1 paragraph">
                                    <label class="text-danger">Paragraph:</label>
                                    <p class="white-space-pre-line">{!! $paragraph !!}</p>
                                </div>
                                <div class="col-lg-1 py-1 image">
                                    <a href="javascript:void(0);" data-href="{{ $link }}" data-page="{{ $result['page'] }}"
                                       target="_blank" class="pdf-book"><img src="{{ asset('public/assets/frontend/images/pdf-icon1.png') }}" alt="PDF"></a>
                                </div>
                            </div>
                        </div>
                    @endforeach
                    @if ($count == 0)
                        <div class="search-result-item">
                            <div class="book-title border-bottom-0 pb-0">
                                <h5 class="text-danger">No results found for "{{ $keyword }}".</h5>
                            </div>
                        </div>
                    @endif
                </div>
                <script type="text/javascript">
                    $(document).ready(function (){
                        $('html, body').animate({
                            scrollTop: $("#search-result").offset().top - ($(window).width() > 992 ? 164 : 66)
                        }, 500);
                    });
                </script>
            @endif
        </form>
    </div>
    <div id="bottom-sticky-bar" style="display: none;">
        <div class="container position-relative pt-4 pb-3">
            <div class="row">
                <div class="col-lg-10">
                    <div class="d-flex position-relative">
                        <input type="text" class="form-control search-keyword" data-id="1" id="search-keyword-1"
                               placeholder="Example 1: St. Mary and Humility. Example 2: Piercing or Tattooing"
                               value="{{ old('keyword', $keyword) }}">
                        <img class="search-icon" src="{{ asset('public/assets/frontend/images/search-icon.png') }}" width="24" height="24">
                        <a href="javascript:void(0);" class="search-clear"
                           @if (empty(old('keyword', $keyword))) style="display: none;" @endif>X</a>
                    </div>
                    <span class="keyword-error text-warning small" style="display: none;">Please input keyword</span>
                </div>
                <div class="col-lg-2 pl-lg-0">
                    <a href="javascript:void(0);" class="search-button">
                        <span class="btn btn-lg">Search</span>
                    </a>
                </div>
            </div>
            <div class="search-type d-flex mt-1 text-white">
                <label class="mr-3">Select Book:</label>
                <div class="form-check mr-3">
                    <label class="form-check-label">
                        <input type="radio" name="type" value="all" class="form-check-input"
                               @if (empty($selected_type) || $selected_type == 'all') checked @endif> All Books
                    </label>
                </div>
                <div class="form-check mr-3">
                    <label class="form-check-label">
                        <input type="radio" name="type" value="one" class="form-check-input"
                               @if ($selected_type == 'one') checked @endif> One Book
                    </label>
                </div>
                <div class="form-check">
                    <label class="form-check-label">
                        <input type="radio" name="type" value="multiple" class="form-check-input"
                               @if ($selected_type == 'multiple') checked @endif> Multiple Books
                    </label>
                </div>
            </div>
            <a href="javascript:void(0);" class="search-open">
                <i class="fa fa-angle-up"></i>
                <i class="fa fa-angle-down"></i>
            </a>
        </div>
    </div>
@endsection

@section('style')
    <style type="text/css">
        #search-keyword-0 {
            box-shadow: 5px 5px 10px #6b6b6b;
        }
    </style>
@endsection

@section('script')
    <script type="text/javascript">
        $(function() {
            @if (!empty($count))
            $('#total-found').show().find('#book-result').text('Total {{ $count }} paragraph(s) found in {{ count($books) }} book(s).');
            @endif

            $('.search-keyword').on('keyup', function(e) {
                var that = $(this);
                var value = that.val();
                var which = that.data('id');
                $('#search-keyword-' + ((which + 1) % 2)).val(value);
                if (value) {
                    $('.search-clear').show();
                } else {
                    $('.search-clear').hide();
                }
                hideError('keyword');
                if (e.keyCode == 13) {
                    $('.search-button').click();
                }
            });

            $('.search-clear').on('click', function() {
                $('.search-keyword').val('');
                $('.search-clear').hide();
            });

            $('[name=type]').on('click', function() {
                var value = $(this).val();
                $('[name=type][value=' + value + ']').prop('checked', true);
                switch (value) {
                    case 'all':
                        $('#one-book').hide();
                        $('#multiple-books').hide();
                        break;
                    case 'one':
                        $('#one-book').show();
                        $('#multiple-books').hide();
                        break;
                    case 'multiple':
                        $('#one-book').hide();
                        $('#multiple-books').show();
                        break;
                }
                hideError('book');
                window.scrollTo(0, 254);
            });

            $('input[type=checkbox]').on('click', function() {
                hideError('book');
            });

            $('.search-button').on('click', function() {
                var keyword = $('.search-keyword').val();
                var type = $('[name=type]:checked').val();
                var book;
                if (keyword == '') {
                    showError('keyword');
                    return;
                } else if (type == 'one') {
                    book = $('[name=book]:checked').val();
                    if (!book) {
                        showError('book');
                        return;
                    }
                } else if (type == 'multiple') {
                    book = $('input[type=checkbox]:checked').serialize();
                    if (book == '') {
                        showError('book');
                        return;
                    }
                }
                document.searchForm.submit();
            });

            $('.suggestion').on('click', function() {
                var keyword = $(this).text();
                $('.search-keyword').val(keyword);
                document.searchForm.submit();
            });

            $('#bottom-sticky-bar .search-open').on('click', function() {
                $('#bottom-sticky-bar').toggleClass('opened');
            });

            $('.pdf-book').on('click', function() {
                let href = $(this).data('href');
                if (href != '#') {
                    let page = $(this).data('page');
                    let iphone = {{ Browser::isSafari() && (Browser::isMobile() || Browser::isTablet()) ? 'true' : 'false' }};
                    let safari = {{ Browser::isSafari() ? 'true' : 'false' }};
                    if (safari && navigator.maxTouchPoints > 0) iphone = true;
                    href += (iphone ? '#page' : '#page=') + page;
                    openURL(href);
                }
            });
        });

        function openURL(url) {
            $('<a href="'+ url +'" target="_blank"></a>')[0].click();
            //window.location.assign(url);
            //window.open(url);
        }

        function showError(type) {
            $('.' + type + '-error').show();
            if (type == 'keyword') {
                $('#bottom-sticky-bar').addClass('show-keyword-error');
            }
        }

        function hideError(type) {
            $('.' + type + '-error').hide();
            if (type == 'keyword') {
                $('#bottom-sticky-bar').removeClass('show-keyword-error');
            }
        }

        var searchBox = document.getElementById("main-search-form");
        var sticky = searchBox.offsetTop;
        window.onscroll = function() {
            if (window.pageYOffset >= sticky) {
                $('#bottom-sticky-bar').show();
            } else {
                $('#bottom-sticky-bar').hide();
            }
        };
    </script>
@endsection
