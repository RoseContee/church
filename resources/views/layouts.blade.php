<!DOCTYPE html>
<html lang="en">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <meta name=viewport content="width=device-width, initial-scale=1">

    <link rel="icon" type="image/png" href="{{ asset('favicon.png') }}"/>

    <meta property="og:site_name" content="CopticSSC.org"/>
    <meta name="csrf-token" content="{{ csrf_token() }}"/>

    @yield('SEO')

    <link href="{{ asset('public/assets/font-awesome/css/font-awesome.min.css') }}" rel="stylesheet" type="text/css"/>
    <link href="{{ asset('public/assets/plugins/bootstrap/css/bootstrap.min.css') }}" rel="stylesheet" type="text/css">
    <link href="{{ asset('public/assets/frontend/css/style.css') }}" rel="stylesheet" type="text/css">

    <script src="https://www.google.com/recaptcha/api.js" async defer></script>

    <script src="{{ asset('public/assets/plugins/jquery/jquery.min.js') }}"></script>

    @yield('style')

</head>
<body class="{{ $menu }}">
<header>
    <div class="text-center pt-3 d-none d-lg-block">
        <a href="{{ route('index') }}">
            <img src="{{ asset('public/assets/frontend/images/logo.png') }}" class="logo" alt="logo">
        </a>
    </div>

    <nav class="navbar navbar-expand-lg navbar-light">
        <a class="navbar-brand d-block d-lg-none" href="{{ route('index') }}">
            <img src="{{ asset('public/assets/frontend/images/logo.png') }}" class="logo" alt="logo">
        </a>
        <button class="navbar-toggler collapsed" type="button" data-toggle="collapse" data-target="#mainMenu">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div id="mainMenu" class="collapse navbar-collapse justify-content-center">
            <ul class="navbar-nav text-uppercase text-center">
                <li class="nav-item">
                    <a href="{{ route('index') }}" class="nav-link">Home</a>
                </li>
                <li class="nav-item">
                    <a href="{{ route('curriculum.html') }}" class="nav-link">Curriculum</a>
                </li>
                <li class="nav-item">
                    <a href="{{ route('spiritual-subjects.html') }}" class="nav-link">Spiritual Subjects</a>
                </li>
                <li class="nav-item">
                    <a href="{{ route('search.html') }}" class="nav-link">Search</a>
                </li>
                <li class="nav-item">
                    <a href="{{ route('contact-us.html') }}" class="nav-link">Contact Us</a>
                </li>
                <li class="nav-item">
                    <a href="{{ route('about-us.html') }}" class="nav-link">About Us</a>
                </li>
            </ul>
        </div>
    </nav>
</header>

<div class="banner-wrap text-center text-white">
    @yield('page-title')
</div>

@yield('content')

<div class="third-section">
    <div class="container py-5">
        <div class="row">
            <div class="col-12 tesminal">
                <h2 class="page-title">
                    Remembering<br>HIS HOLINESS POPE SHENOUDA III
                </h2>
                <p>Pope of Alexandria and the Patriarch of the Holy Apostolic See of Saint Mark the <br> Evangelist of the Coptic Orthodox Church of Alexandria</p>
                <h3 class="page-title">1923 - 2012</h3>
            </div>
        </div>
    </div>
</div>

<footer class="py-3">
    <div class="container">
        <div class="row">
            <div class="col-lg-5 py-2">
                <h4 class="page-title">Subscribe For Newsletter!</h4>
                <div class="pb-2">Register now to get new updates on promotions & coupons.</div>

                <!-- Begin Mailchimp Signup Form -->
                <link href="//cdn-images.mailchimp.com/embedcode/classic-10_7.css" rel="stylesheet" type="text/css">
                <style type="text/css">
                    /* Add your own Mailchimp form style overrides in your site stylesheet or in this style block.
                       We recommend moving this block and the preceding CSS link to the HEAD of your HTML file. */
                    #mc_embed_signup form {
                        padding: 0;
                    }

                    #mc_embed_signup .mc-field-group input {
                        font-family: 'Avantgarde';
                        width: 85%;
                        height: calc(1.5em + .75rem + 2px);
                        padding: .3rem .75rem;
                        font-size: 16px;
                        color: #fff;
                        background-color: transparent;
                        border: 1px solid #e0e0e0;
                    }

                    #mc_embed_signup .mc-field-group input:focus-visible {
                        outline: none;
                    }

                    #mc_embed_signup .mc-field-group input::placeholder { /* Chrome, Firefox, Opera, Safari 10.1+ */
                        color: #fff;
                        opacity: 1; /* Firefox */
                    }

                    #mc_embed_signup .mc-field-group input:-ms-input-placeholder { /* Internet Explorer 10-11 */
                        color: #fff;
                    }

                    #mc_embed_signup .mc-field-group input::-ms-input-placeholder { /* Microsoft Edge */
                        color: #fff;
                    }

                    #mc_embed_signup .button {
                        background-color: #fff;
                        color: #B39964 !important;
                        border-radius: 0;
                        border: 2px solid #fff;
                    }

                    #mc_embed_signup .button:hover {
                        background: #B39964;
                        color: white !important;
                    }

                    #mc_embed_signup #mc-embedded-subscribe-form div.mce_inline_error {
                        font-size: 12px;
                        line-height: 0;
                        background: none;
                    }
                </style>
                <div id="mc_embed_signup">
                    <form action="https://copticssc.us5.list-manage.com/subscribe/post?u=1b36aee5fa15bcf449fb75923&amp;id=231c4e6936" method="post" id="mc-embedded-subscribe-form" name="mc-embedded-subscribe-form" class="validate" target="_blank" novalidate onsubmit="subscribeUser();">
                        <div id="mc_embed_signup_scroll">

                            <div class="mc-field-group">
                                <input type="email" value="" name="EMAIL" class="required email" id="mce-EMAIL" placeholder="Your Email Address...">
                            </div>
                            <div id="mce-responses" class="clear">
                                <div class="response" id="mce-error-response" style="display:none"></div>
                                <div class="response" id="mce-success-response" style="display:none"></div>
                            </div>    <!-- real people should not fill this in and expect good things - do not remove this or risk form bot signups-->
                            <div style="position: absolute; left: -5000px;" aria-hidden="true">
                                <input type="text" name="b_1b36aee5fa15bcf449fb75923_231c4e6936" tabindex="-1" value="">
                            </div>
                            <div class="clear"><input type="submit" value="Subscribe" name="subscribe" id="mc-embedded-subscribe" class="button"></div>
                        </div>
                    </form>
                </div>
                <script type='text/javascript' src='//s3.amazonaws.com/downloads.mailchimp.com/js/mc-validate.js'></script>
                <script type='text/javascript'>(function($) {window.fnames = new Array(); window.ftypes = new Array();fnames[0]='EMAIL';ftypes[0]='email';fnames[1]='FNAME';ftypes[1]='text';fnames[2]='LNAME';ftypes[2]='text';fnames[3]='ADDRESS';ftypes[3]='address';fnames[4]='PHONE';ftypes[4]='phone';fnames[5]='BIRTHDAY';ftypes[5]='birthday';}(jQuery));var $mcj = jQuery.noConflict(true);</script>
                @if (!empty($setting['twitter_link']) || !empty($setting['facebook_link']) || !empty($setting['instagram_link']))
                    <h5 class="page-title">Follow Us</h5>
                @endif
                <div class="social-links">
                    @if (!empty($setting['twitter_link']))
                        <a href="{{ $setting['twitter_link'] }}" target="_blank">
                            <img class="img-fluid" src="{{ asset('public/assets/frontend/images/social/twitter.png') }}" alt="twitter">
                        </a>
                    @endif
                    @if (!empty($setting['facebook_link']))
                        <a href="{{ $setting['facebook_link'] }}" target="_blank">
                            <img class="img-fluid" src="{{ asset('public/assets/frontend/images/social/facebook.png') }}" alt="facebook">
                        </a>
                    @endif
                    @if (!empty($setting['instagram_link']))
                        <a href="{{ $setting['instagram_link'] }}" target="_blank">
                            <img class="img-fluid" src="{{ asset('public/assets/frontend/images/social/instagram.png') }}" alt="instagram">
                        </a>
                    @endif
                </div>
            </div>
            <div class="col-lg-2 col-md-4 py-2">
                <h4 class="page-title pb-2">Links</h4>
                <ul>
                    <li><a href="{{ route('index') }}">Home</a></li>
                    <li><a href="{{ route('curriculum.html') }}">Curriculum</a></li>
                    <li><a href="{{ route('spiritual-subjects.html') }}">Spiritual Subjects</a></li>
                    <li><a href="{{ route('search.html') }}">Search</a></li>
                    <li><a href="{{ route('contact-us.html') }}">Contact Us</a></li>
                    <li><a href="{{ route('about-us.html') }}">About Us</a></li>
                    <li><a href="{{ route('privacy') }}">Privacy Policy</a></li>
                </ul>
            </div>
            <div class="col-lg-5 col-md-8 py-2">
                <h4 class="page-title pb-2">Curriculum</h4>
                <ul>
                    <li><a href="{{ route('curriculum.html') }}">Sunday School Curriculum</a></li>
                    <li><a href="{{ route('curriculum.html') }}">Servant's Prep Curriculum</a></li>
                    <li><a href="{{ route('curriculum.html') }}">Hymns of Praise Book</a></li>
                    <li><a href="{{ route('curriculum.html') }}">Contemporary Issues</a></li>
                    <li><a href="{{ route('curriculum.html') }}">Church Agape Sessions after the Divine Liturgy</a></li>
                </ul>
            </div>
        </div>
    </div>
</footer>

<script>
    (function (i, s, o, g, r, a, m) {
        i['GoogleAnalyticsObject'] = r;
        i[r] = i[r] || function () {
                (i[r].q = i[r].q || []).push(arguments)
            }, i[r].l = 1 * new Date();
        a = s.createElement(o),
            m = s.getElementsByTagName(o)[0];
        a.async = 1;
        a.src = g;
        m.parentNode.insertBefore(a, m)
    })(window, document, 'script', 'https://www.google-analytics.com/analytics.js', 'ga');
    ga('create', 'UA-54075427-2', 'auto');
    ga('send', 'pageview');
</script>

<script src="{{ asset('public/assets/plugins/popper/popper.min.js') }}"></script>
<script src="{{ asset('public/assets/plugins/bootstrap/js/bootstrap.min.js') }}"></script>

<script>
    $.ajaxSetup({
        headers: {
            'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
        }
    });

    function subscribeUser() {
        let email = $('#mce-EMAIL').val();
        if (email) {
            $.ajax({
                url: '{{ route('subscribe') }}',
                method: 'POST',
                data: {
                    email: email,
                },
                success: function(data) {
                    console.log(data);
                }
            })
        }
    }
</script>

@yield('script')

</body>
</html>
