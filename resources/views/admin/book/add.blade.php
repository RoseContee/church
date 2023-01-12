@extends('admin.layout')

@section('title', empty($book) ? 'Add Book' : 'Update Book')

@section('content')
<!-- Content Wrapper. Contains page content -->
<div class="content-wrapper">
    <!-- Content Header (Page header) -->
    <div class="content-header">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-sm-6">
                    <h1 class="m-0 text-dark">{{ empty($book) ? 'Add Book for '.$category : 'Update Book' }}</h1>
                </div><!-- /.col -->
                <div class="col-sm-6">
                    <ol class="breadcrumb float-sm-right">
                        <li class="breadcrumb-item"><a href="#">Home</a></li>
                        <li class="breadcrumb-item active">Book</li>
                    </ol>
                </div><!-- /.col -->
            </div><!-- /.row -->
        </div><!-- /.container-fluid -->
    </div>
    <!-- /.content-header -->

    <!-- Main content -->
    <section class="content">
        @if(session('info_message'))
            <div class="alert alert-info alert-dismissible">
                <button type="button" class="close" data-dismiss="alert" aria-hidden="true">x</button>
                <?php echo session('info_message') ?>
            </div>
        @endif
        @if(session('error_message'))
            <div class="alert alert-danger alert-dismissible">
                <button type="button" class="close" data-dismiss="alert" aria-hidden="true">x</button>
                <?php echo session('error_message') ?>
            </div>
        @endif
        <div class="row">
            <div class="col-12">
                <div class="card">
                    <form action="{{ url()->current() }}" class="form-horizontal" method="POST" enctype="multipart/form-data" onsubmit="$('#loading').show();">
                        {!! csrf_field() !!}
                        <!-- /.card-header -->
                        <div class="card-body">
                            <div class="form-group">
                                <div class="row">
                                    <label for="pdf" class="col-sm-2 control-label">PDF: @if (empty($book['pdf']))<span class="required">*</span>@endif</label>

                                    <div class="col-sm-9 @if ($errors->has('pdf')) has-error @endif">
                                        <div class="custom-file">
                                            <input type="file" class="custom-file-input" id="uploadFile" name="pdf" @if (empty($book['pdf'])) required @endif
                                                   accept="application/pdf">
                                            <label class="custom-file-label" for="uploadFile">Choose file</label>
                                        </div>
                                        @if ($errors->has('pdf'))<span class="w-100 ml-2 small error">{{ $errors->first('pdf') }}</span>@endif
                                    </div>
                                </div>

                                {{--<div class="row">
                                    <label for="title" class="col-sm-2 control-label">Title: <span class="required">*</span></label>

                                    <div class="col-sm-9 @if ($errors->has('title')) has-error @endif">
                                        <input type="text" name="title" id="title" class="form-control" placeholder="Book title" required
                                                value="{{ old('title', empty($book) ? '' : $book['title']) }}">
                                        @if ($errors->has('title'))<span class="w-100 ml-2 small error">{{ $errors->first('title') }}</span>@endif
                                    </div>
                                </div>--}}

                                <div class="row">
                                    <label for="e_book" class="col-sm-2 control-label">E-Book: </label>

                                    <div class="col-sm-9 @if ($errors->has('e_book')) has-error @endif">
                                        <input type="url" name="e_book" id="e_book" class="form-control" placeholder="E-Book link"
                                                value="{{ old('e_book', empty($book) ? '' : $book['e_book']) }}">
                                        @if ($errors->has('e_book'))<span class="w-100 ml-2 small error">{{ $errors->first('e_book') }}</span>@endif
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /.card-body -->
                        <div class="card-footer">
                            <button type="submit" class="btn btn-primary mr-2">Save</button>
                            <a href="{{ route('admin.books', $submenu) }}" class="btn btn-danger mr-2">Cancel</a>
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

@section('style')
@endsection

@section('script')
    <script type="text/javascript">
        /*$(".custom-file-input").on("change", function () {
            var title, fileName = $(this).val().split("\\").pop();
            if (fileName == '') {
                fileName = 'Choose file';
                title = '';
            } else {
                title = ucword(fileName.split('.')[0].split('_').join(' '));
            }
            $(this).siblings(".custom-file-label").html(fileName);
            $('#title').val(title);
        });

        function ucword(string) {
            return string.toLowerCase().replace(/\b[a-z]/g, function(letter) {
                return letter.toUpperCase();
            });
        }*/
    </script>
@endsection
