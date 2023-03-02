@extends('admin.partials.layout')

@php
    $title = empty($colouring) ? 'Add Colouring' : 'Edit Colouring';
    $url = empty($colouring) ? route('admin.colouring.store') : route('admin.colouring.update', $colouring['id']);
@endphp
@section('title', $title)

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
                    <h1 class="m-0 text-dark">{{ $title }}</h1>
                </div><!-- /.col -->
                <div class="col-sm-6">
                    <ol class="breadcrumb float-sm-right">
                        <li class="breadcrumb-item"><a href="#">Home</a></li>
                        <li class="breadcrumb-item active">Colouring</li>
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
                        @if (!empty($colouring)) @method('PUT') @endif
                        @csrf
                        <!-- /.card-header -->
                        <div class="card-body">
                            <div class="form-group">
                                @if (empty($colouring))
                                    <div class="row">
                                        <label for="book" class="col-sm-2 control-label">Book: <span class="required">*</span></label>

                                        <div class="col-sm-9 @error('book') has-error @enderror">
                                            <select id="book" name="book" class="form-control" required>
                                                @foreach ($books as $book)
                                                    <option value="{{ $book['id'] }}">{{ $book['title'] }}</option>
                                                @endforeach
                                            </select>
                                            @error('book')
                                                <span class="w-100 ml-2 small error">{{ $message }}</span>
                                            @enderror
                                        </div>
                                    </div>
                                @endif

                                <div class="row">
                                    <label for="chapter" class="col-sm-2 control-label">Chapter:</label>

                                    <div class="col-sm-9 @error('chapter') has-error @enderror">
                                        <input type="text" id="chapter" name="chapter" class="form-control"
                                               value="{{ old('chapter', $colouring['chapter'] ?? '') }}" placeholder="Enter chapter">
                                        @error('chapter')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="section" class="col-sm-2 control-label">Section:</label>

                                    <div class="col-sm-9 @error('section') has-error @enderror">
                                        <input type="text" id="section" name="section" class="form-control"
                                               value="{{ old('section', $colouring['section'] ?? '') }}" placeholder="Enter section">
                                        @error('section')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="lesson" class="col-sm-2 control-label">Lesson: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('lesson') has-error @enderror">
                                        <input type="text" id="lesson" name="lesson" class="form-control" required
                                               value="{{ old('lesson', $colouring['lesson'] ?? '') }}" placeholder="Enter lesson">
                                        @error('lesson')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="page" class="col-sm-2 control-label">Page: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('page') has-error @enderror">
                                        <input type="number" id="page" name="page" class="form-control" required
                                                value="{{ old('page', $colouring['page'] ?? '') }}" placeholder="Enter page number">
                                        @error('page')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="pdf_page" class="col-sm-2 control-label">PDF Page: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('pdf_page') has-error @enderror">
                                        <input type="text" id="pdf_page" name="pdf_page" class="form-control" required
                                                value="{{ old('pdf_page', $colouring['real_page'] ?? '') }}" placeholder="Enter pdf page number">
                                        @error('pdf_page')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /.card-body -->
                        <div class="card-footer">
                            <button type="submit" class="btn btn-sm btn-primary mr-2">Save</button>
                            <a href="{{ route('admin.colouring.index') }}" class="btn btn-sm btn-danger">Cancel</a>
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
@endsection
