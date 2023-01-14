@extends('admin.partials.layout')

@section('title', 'Videos')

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
                    <h1 class="m-0 text-dark">Videos</h1>
                </div><!-- /.col -->
                <div class="col-sm-6">
                    <ol class="breadcrumb float-sm-right">
                        <li class="breadcrumb-item"><a href="#">Home</a></li>
                        <li class="breadcrumb-item active">Videos</li>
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
                    <div class="card-header">
                        <div class="row">
                            <div class="col-12">
                                <a href="{{ route('admin.videos.create') }}" class="btn btn-sm btn-primary mr-2 mt-2 mt-sm-0">
                                    <i class="fas fa-plus"></i> Add New
                                </a>
                                <div class="float-right mt-2 mt-sm-0">
                                    <a href="{{ route('admin.videos.download') }}" class="btn btn-sm btn-info mr-2">
                                        <i class="fa fa-download"></i> Download CSV
                                    </a>
                                    <a href="{{ route('admin.videos.upload') }}" class="btn btn-sm btn-success">
                                        <i class="fa fa-upload"></i> Upload CSV
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-body">
                        <table id="videos" class="table table-bordered table-striped table-responsive">
                            <thead>
                            <tr>
                                <th style="width: 10px;">No</th>
                                <th>Book</th>
                                <th>Chapter</th>
                                <th>Section</th>
                                <th>Lesson</th>
                                <th>Title</th>
                                <th style="width: 80px">Action</th>
                            </tr>
                            </thead>
                            <tbody>
                            @foreach ($videos as $index => $video)
                                <tr>
                                    <td>{{ ++$index }}</td>
                                    <td>{{ $video['book']['title'] }}</td>
                                    <td>{{ $video['chapter'] }}</td>
                                    <td>{{ $video['section'] }}</td>
                                    <td>{{ $video['lesson'] }}</td>
                                    <td>
                                        <a href="{{ $video['link'] }}" target="_blank">{{ $video['title'] }}</a>
                                    </td>
                                    <td class="text-center">
                                        <a class="btn btn-sm btn-success" href="{{ route('admin.videos.edit', $video['id']) }}">
                                            <i class="fas fa-edit"></i>
                                        </a>
                                        <a class="btn btn-sm btn-danger" href="javascript:void(0);" onclick="deleteVideo({{ $video['id'] }})">
                                            <i class="fas fa-trash"></i>
                                        </a>
                                    </td>
                                </tr>
                            @endforeach
                            </tbody>
                            <tfoot>
                            <tr>
                                <th>No</th>
                                <th>Book</th>
                                <th>Chapter</th>
                                <th>Section</th>
                                <th>Lesson</th>
                                <th>Title</th>
                                <th>Action</th>
                            </tr>
                            </tfoot>
                        </table>
                    </div>
                    <!-- /.card-body -->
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

<div class="modal fade" id="deleteModal">
    <div class="modal-dialog">
        <form action="" method="POST">
            @method('DELETE')
            @csrf
            <div class="modal-content">
                <div class="modal-header">
                    <h4 class="modal-title">Delete Song</h4>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-sm-12">
                            <p>Are you sure to delete?</p>
                        </div>
                    </div>
                </div>
                <div class="modal-footer justify-content-between">
                    <button type="submit" class="btn btn-danger">Yes</button>
                    <button type="button" class="btn btn-default" data-dismiss="modal">No</button>
                </div>
            </div>
            <!-- /.modal-content -->
        </form>
    </div>
    <!-- /.modal-dialog -->
</div>
<!-- /.modal -->
@endsection

@section('script')
<!-- page script -->
<script type="text/javascript">
    $(function () {
        $("#videos").DataTable({
            "columnDefs": [
                { "orderable": false, "targets": [6] },
                { "searchable": false, "targets": [0, 6] }
            ],
            "lengthMenu": [[50, 100, 200, 500], [50, 100, 200, 500]]
        })

        $('#deleteModal').on('hide.bs.modal', function() {
            $(this).find('form').attr('action', '')
        })
    })

    function deleteVideo(id) {
        $('#deleteModal').modal('show').find('form').attr('action', '{{ url('/admin/videos') }}/' + id)
    }
</script>
@endsection
