@extends('admin.partials.layout')

@section('title', 'Sermonettes')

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
                    <h1 class="m-0 text-dark">Sermonettes</h1>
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
                    <div class="card-header">
                        <div class="row">
                            <div class="col-12">
                                <a href="{{ route('admin.sermonettes.create') }}" class="btn btn-sm btn-primary mr-2 mt-2 mt-sm-0">
                                    <i class="fas fa-plus"></i> Add New
                                </a>
                                <div class="float-right mt-2 mt-sm-0">
                                    <a href="{{ route('admin.sermonettes.download') }}" class="btn btn-sm btn-info mr-2">
                                        <i class="fa fa-download"></i> Download CSV
                                    </a>
                                    <a href="{{ route('admin.sermonettes.upload') }}" class="btn btn-sm btn-success">
                                        <i class="fa fa-upload"></i> Upload CSV
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card-body">
                        <table id="sermonettes" class="table table-bordered table-striped table-responsive">
                            <thead>
                            <tr>
                                <th style="width: 10px;">No</th>
                                <th>Title</th>
                                <th>Link</th>
                                <th style="width: 80px">Action</th>
                            </tr>
                            </thead>
                            <tbody>
                            @foreach ($sermonettes as $index => $sermonette)
                                <tr>
                                    <td>{{ ++$index }}</td>
                                    <td>{{ $sermonette['title'] }}</td>
                                    <td>
                                        <a href="{{ $sermonette['link'] }}" target="_blank">{{ $sermonette['link'] }}</a>
                                    </td>
                                    <td class="text-center">
                                        <a class="btn btn-sm btn-success" href="{{ route('admin.sermonettes.edit', $sermonette['id']) }}">
                                            <i class="fas fa-edit"></i>
                                        </a>
                                        <a class="btn btn-sm btn-danger" href="javascript:void(0);" onclick="deleteSermonette({{ $sermonette['id'] }})">
                                            <i class="fas fa-trash"></i>
                                        </a>
                                    </td>
                                </tr>
                            @endforeach
                            </tbody>
                            <tfoot>
                            <tr>
                                <th>No</th>
                                <th>Title</th>
                                <th>Link</th>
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
                    <h4 class="modal-title">Delete Sermonette</h4>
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
        $("#sermonettes").DataTable({
            "columnDefs": [
                { "orderable": false, "targets": [3] },
                { "searchable": false, "targets": [0, 3] }
            ],
            "lengthMenu": [[50, 100, 200, 500], [50, 100, 200, 500]]
        })

        $('#deleteModal').on('hide.bs.modal', function() {
            $(this).find('form').attr('action', '')
        })
    })

    function deleteSermonette(id) {
        $('#deleteModal').modal('show').find('form').attr('action', '{{ url('/admin/sermonettes') }}/' + id)
    }
</script>
@endsection
