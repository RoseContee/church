@extends('admin.partials.layout')

@php
    $title = empty($sermonette) ? 'Add Sermonette' : 'Edit Sermonette';
    $url = empty($sermonette) ? route('admin.sermonettes.store') : route('admin.sermonettes.update', $sermonette['id']);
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
                        <li class="breadcrumb-item active">Sermonettes</li>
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
                        @if (!empty($sermonette)) @method('PUT') @endif
                        @csrf
                        <!-- /.card-header -->
                        <div class="card-body">
                            <div class="form-group">
                                <div class="row">
                                    <label for="title" class="col-sm-2 control-label">Title: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('title') has-error @enderror">
                                        <input type="text" id="title" name="title" class="form-control" required
                                               value="{{ old('title', $sermonette['title'] ?? '') }}" placeholder="Enter title">
                                        @error('title')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>

                                <div class="row">
                                    <label for="link" class="col-sm-2 control-label">Link: <span class="required">*</span></label>

                                    <div class="col-sm-9 @error('link') has-error @enderror">
                                        <input type="url" id="link" name="link" class="form-control" required
                                               value="{{ old('link', $sermonette['link'] ?? '') }}" placeholder="Enter link">
                                        @error('link')
                                            <span class="w-100 ml-2 small error">{{ $message }}</span>
                                        @enderror
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- /.card-body -->
                        <div class="card-footer">
                            <button type="submit" class="btn btn-sm btn-primary mr-2">Save</button>
                            <a href="{{ route('admin.sermonettes.index') }}" class="btn btn-sm btn-danger">Cancel</a>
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
