<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Admin | @yield('title', '')</title>
	
    <link rel="icon" type="image/png" href="{{ asset('favicon.png') }}"/>
	
    <!-- Tell the browser to be responsive to screen width -->
    <meta content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" name="viewport">

    <!-- Theme style -->
    <link rel="stylesheet" href="{{ asset('public/assets/admin/dist/css/adminlte.min.css') }}">
    <!-- Google Font: Source Sans Pro -->
    <link href="{{ asset('public/assets/admin/googlefonts/css/fonts.css') }}" rel="stylesheet">

    <!-- Custom CSS -->
    <link href="{{ asset('public/assets/admin/css/style.css') }}" rel="stylesheet">
</head>
<body class="hold-transition login-page">
<div class="login-box">

    @yield('content')

</div>
<!-- /.login-box -->

</body>
</html>
