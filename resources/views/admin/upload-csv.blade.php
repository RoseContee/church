@extends('admin.partials.layout')

@section('title', 'Upload CSV')

@section('style')
@endsection

@section('content')
    <!-- Content Wrapper. Contains page content -->
    <div class="content-wrapper">
        <!-- Content Header (Page header) -->
        <div class="content-header">
            <div class="container-fluid">
                <div class="row mb-2">
                    <div class="col-sm-6">
                        <h1 class="m-0 text-dark">Upload CSV</h1>
                    </div><!-- /.col -->
                    <div class="col-sm-6">
                        <ol class="breadcrumb float-sm-right">
                            <li class="breadcrumb-item"><a href="#">Home</a></li>
                            <li class="breadcrumb-item active">{{ $menu }}</li>
                        </ol>
                    </div><!-- /.col -->
                </div><!-- /.row -->
            </div><!-- /.container-fluid -->
        </div>
        <!-- /.content-header -->

        <!-- Main content -->
        <section class="content">

            @include('admin.partials.messages')

            <div class="row">
                <div class="col-12">
                    <div class="card">
                        <form action="{{ $url }}" class="form-horizontal" method="POST" enctype="multipart/form-data"
                              onsubmit="$('#loading').show();">
                        @csrf
                        <!-- /.card-header -->
                            <div class="card-body">
                                <div class="form-group">
                                    <div class="row">
                                        <label for="csv" class="col-sm-2 control-label">
                                            CSV File: <span class="required">*</span>
                                        </label>

                                        <div class="col-sm-9 @error('csv') has-error @enderror">
                                            <div class="custom-file">
                                                <input type="file" id="uploadFile" name="csv" class="custom-file-input"
                                                       accept="text/csv" required>
                                                <label class="custom-file-label" for="uploadFile">Choose file</label>
                                            </div>
                                            @error('csv')
                                                <span class="w-100 ml-2 small error">{{ $message }}</span>
                                            @enderror
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- /.card-body -->
                            <div class="card-footer">
                                <button type="submit" class="btn btn-sm btn-primary mr-2">Upload</button>
                                <a href="{{ $cancel_url }}" class="btn btn-sm btn-danger">Cancel</a>
                            </div>
                            <!-- /.card-footer -->
                        </form>
                    </div>
                    <!-- /.card -->
                </div>
                <!-- /.col -->
            </div>
            <!-- /.row -->
        </section>
        <!-- /.content -->
    </div>
    <!-- /.content-wrapper -->
@endsection

@section('script')
    <script type="text/javascript">
        $(function() {
            $(".custom-file-input").on("change", function () {
                var title, fileName = $(this).val().split("\\").pop()
                if (fileName == '') {
                    fileName = 'Choose file'
                    title = ''
                } else {
                    title = ucword(fileName.split('.')[0].split('_').join(' '))
                }
                $(this).siblings(".custom-file-label").html(fileName)
                $('#title').val(title)
            })
        })

        function ucword(string) {
            return string.toLowerCase().replace(/\b[a-z]/g, function(letter) {
                return letter.toUpperCase()
            })
        }
    </script>
@endsection
