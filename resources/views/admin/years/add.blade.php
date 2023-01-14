@extends('admin.partials.layout')

@php
    $title = empty($year) ? 'Add Year Index' : 'Edit Year Index';
    $url = empty($year) ? route('admin.years.store') : route('admin.years.update', $year['id'])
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
                        <li class="breadcrumb-item active">Years</li>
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
                        @if (!empty($year)) @method('PUT') @endif
                        @csrf
                        <!-- /.card-header -->
                        <div class="card-body">
                            <div class="form-group">
                                @if (empty($year))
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
                                    <label for="years" class="col-sm-2 control-label">Years: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('years') has-error @enderror">
                                        <input type="text" id="years" name="years" class="form-control" required
                                               value="{{ old('years', trim($year['years'] ?? '', ',')) }}" placeholder="Enter years">
                                        @error('years')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                        <div class="ml-2 small">Years separated by comma</div>
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="page" class="col-sm-2 control-label">Page: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('page') has-error @enderror">
                                        <input type="number" id="page" name="page" class="form-control" required
                                                value="{{ old('page', $year['page'] ?? '') }}" placeholder="Enter page number">
                                        @error('page')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /.card-body -->
                        <div class="card-footer">
                            <button type="submit" class="btn btn-sm btn-primary mr-2">Save</button>
                            <a href="{{ route('admin.years.index') }}" class="btn btn-sm btn-danger">Cancel</a>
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
