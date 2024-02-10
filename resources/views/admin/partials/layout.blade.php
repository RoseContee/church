<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Admin | @yield('title') </title>

    <link rel="icon" type="image/png" href="{{ asset('favicon.png') }}"/>

    <!-- Tell the browser to be responsive to screen width -->
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <!-- Font Awesome -->
    <link rel="stylesheet" href="{{ asset('public/assets/plugins/fontawesome-free/css/all.min.css') }}">
    <!-- Toastr -->
    <link rel="stylesheet" href="{{ asset('public/assets/plugins/toastr/toastr.min.css') }}">
    <!-- DataTables -->
    <link rel="stylesheet" href="{{ asset('public/assets/plugins/datatables/dataTables.bootstrap4.css') }}">
    <!-- Theme style -->
    <link rel="stylesheet" href="{{ asset('public/assets/admin/dist/css/adminlte.min.css') }}">

    <!-- Custom CSS -->
    <link rel="stylesheet" href="{{ asset('public/assets/admin/css/style.css') }}">

    <!-- Google Font: Source Sans Pro -->
    <link href="{{ asset('public/assets/admin/googlefonts/css/fonts.css') }}" rel="stylesheet">

    @yield('style')
</head>

<body class="hold-transition sidebar-mini layout-fixed">
<div class="wrapper">
    <div id="loading" class="overlay justify-content-center align-items-center" style="display: none;">
        <i class="fas fa-2x fa-sync fa-spin"></i>
    </div>

    <!-- Navbar -->
    <nav class="main-header navbar navbar-expand navbar-white navbar-light border-bottom">
        <!-- Left navbar links -->
        <ul class="navbar-nav">
            <li class="nav-item">
                <a class="nav-link" data-widget="pushmenu" href="#"><i class="fas fa-bars"></i></a>
            </li>
        </ul>
    </nav>
    <!-- /.navbar -->

    <!-- Main Sidebar Container -->
    <aside class="main-sidebar sidebar-dark-primary elevation-4">
        <!-- Brand Logo -->
        <a href="{{ route('admin') }}" class="brand-link">
            <img src="{{ asset('public/assets/admin/dist/img/logo.png') }}" alt="AdminLTE Logo" class="brand-image img-circle elevation-3">
            <span class="brand-text font-weight-light">Coptic SSC</span>
        </a>

        <!-- Sidebar -->
        <div class="sidebar">
            <!-- Sidebar Menu -->
            <nav class="mt-2">
                <ul class="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">
                    <!-- Add icons to the links using the .nav-icon class
                         with font-awesome or any other icon font library -->
                    <li class="nav-item @if($menu == 'Books') menu-open @endif">
                        <a href="#" class="nav-link @if($menu == 'Books') active @endif">
                            <i class="nav-icon fas fa-book"></i>
                            <p>
                                Books
                                <i class="right fas fa-angle-left"></i>
                            </p>
                        </a>
                        <ul class="nav nav-treeview">
                            <li class="nav-item">
                                <a href="{{ route('admin.books.index', 1) }}"
                                   class="nav-link @if(($submenu ?? '') == 1) active @endif">
                                    <i class="fas fa-server nav-icon"></i>
                                    <p>Sunday School</p>
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="{{ route('admin.books.index', 2) }}"
                                   class="nav-link @if(($submenu ?? '') == 2) active @endif">
                                    <i class="fas fa-server nav-icon"></i>
                                    <p>Servant's Prep</p>
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="{{ route('admin.books.index', 3) }}"
                                   class="nav-link @if(($submenu ?? '') == 3) active @endif">
                                    <i class="fas fa-server nav-icon"></i>
                                    <p>Hymns of Praise</p>
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="{{ route('admin.books.index', 4) }}"
                                   class="nav-link @if(($submenu ?? '') == 4) active @endif">
                                    <i class="fas fa-server nav-icon"></i>
                                    <p>Contemporary Issues</p>
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="{{ route('admin.books.index', 5) }}"
                                   class="nav-link @if(($submenu ?? '') == 5) active @endif">
                                    <i class="fas fa-server nav-icon"></i>
                                    <p>Church Agape Sessions</p>
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="{{ route('admin.books.index', 6) }}"
                                   class="nav-link @if(($submenu ?? '') == 6) active @endif">
                                    <i class="fas fa-server nav-icon"></i>
                                    <p>Spiritual Subjects</p>
                                </a>
                            </li>
                            <li class="nav-item">
                                <a href="{{ route('admin.books.index', 7) }}"
                                   class="nav-link @if(($submenu ?? '') == 7) active @endif">
                                    <i class="fas fa-server nav-icon"></i>
                                    <p>Patrology</p>
                                </a>
                            </li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <a href="{{ route('admin.years.index') }}" class="nav-link @if($menu == 'Years') active @endif">
                            <i class="nav-icon fas fa-calendar"></i>
                            <p>Years Index</p>
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="{{ route('admin.colouring.index') }}" class="nav-link @if($menu == 'Colouring') active @endif">
                            <i class="nav-icon fas fa-image"></i>
                            <p>Colouring</p>
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="{{ route('admin.songs.index') }}" class="nav-link @if($menu == 'Songs') active @endif">
                            <i class="nav-icon fas fa-music"></i>
                            <p>Songs</p>
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="{{ route('admin.videos.index') }}" class="nav-link @if($menu == 'Videos') active @endif">
                            <i class="nav-icon fas fa-video"></i>
                            <p>Videos</p>
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="{{ route('admin.sermonettes.index') }}" class="nav-link @if($menu == 'Sermonettes') active @endif">
                            <i class="nav-icon fas fa-play-circle"></i>
                            <p>Sermonettes</p>
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="{{ route('admin.settings') }}" class="nav-link @if($menu == 'Settings') active @endif">
                            <i class="nav-icon fas fa-tools"></i>
                            <p>Settings</p>
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="{{ route('admin.app-settings') }}" class="nav-link @if($menu == 'APP Settings') active @endif">
                            <i class="nav-icon fas fa-mobile-alt"></i>
                            <p>APP Settings</p>
                        </a>
                    </li>
                    <li class="nav-item">
                        <a href="{{ route('admin.logout') }}" class="nav-link">
                            <i class="nav-icon fas fa-power-off"></i>
                            <p>Logout</p>
                        </a>
                    </li>
                </ul>
            </nav>
            <!-- /.sidebar-menu -->
        </div>
        <!-- /.sidebar -->
    </aside>

    @yield('content')

    <footer class="main-footer">
        <strong>Copyright &copy; {{ date('Y') }} </strong> All rights reserved.
        <div class="float-right d-none d-sm-inline-block">
            <b>Version</b> 1
        </div>
    </footer>
</div>
<!-- ./wrapper -->

<!-- jQuery -->
<script src="{{ asset('public/assets/plugins/jquery/jquery.min.js') }}"></script>
<!-- jQuery UI 1.11.4 -->
<script src="{{ asset('public/assets/plugins/jquery-ui/jquery-ui.min.js') }}"></script>
<!-- Popper -->
<script src="{{ asset('public/assets/plugins/popper/popper.min.js') }}"></script>
<!-- Bootstrap 4 -->
<script src="{{ asset('public/assets/plugins/bootstrap/js/bootstrap.min.js') }}"></script>
<!-- Toastr -->
<script src="{{ asset('public/assets/plugins/toastr/toastr.min.js') }}"></script>
<!-- DataTables -->
<script src="{{ asset('public/assets/plugins/datatables/jquery.dataTables.js') }}"></script>
<script src="{{ asset('public/assets/plugins/datatables/dataTables.bootstrap4.js') }}"></script>
<!-- AdminLTE App -->
<script src="{{ asset('public/assets/admin/dist/js/adminlte.js') }}"></script>

<script type="text/javascript">
    $(function() {
        $.ajaxSetup({
            headers: {
                'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
            }
        })
    })

    @if ($message = session('info_message'))
        toastr.success('{{ $message }}')
    @endif

    @if ($message = session('error_message'))
        toastr.error('{{ $message }}')
    @endif
</script>

@yield('script')

</body>
</html>
