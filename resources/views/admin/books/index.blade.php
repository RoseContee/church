@extends('admin.partials.layout')

@section('title', 'Books List')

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
                    <h1 class="m-0 text-dark">{{ $category }}</h1>
                </div><!-- /.col -->
                <div class="col-sm-6">
                    <ol class="breadcrumb float-sm-right">
                        <li class="breadcrumb-item"><a href="#">Home</a></li>
                        <li class="breadcrumb-item active">Books</li>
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
                    {{--<div class="card-header">
                        <div class="row">
                            <div class="col-12">
                                <a href="{{ route('admin.books.create', $submenu) }}" class="btn btn-primary"><i class="fas fa-plus"></i> New Book</a>
                            </div>
                        </div>
                    </div>--}}
                    <div class="card-body">
                        <table id="books" class="table table-bordered table-striped table-responsive">
                            <thead>
                            <tr>
                                <th style="width: 10px;">No</th>
                                <th>Title</th>
                                <th>PDF</th>
                                <th>e-book</th>
                                <th style="width: 60px">Action</th>
                            </tr>
                            </thead>
                            <tbody>
                            @foreach ($books as $index => $book)
                                <tr>
                                    <td>{{ ++$index }}</td>
                                    <td>{{ $book['title'] }}</td>
                                    <td><a href="{{ asset('public/uploads/'.$book['pdf']) }}" target="_blank">PDF</a></td>
                                    <td>
                                        @if (!empty($book['e_book']))
                                            <a href="{{ $book['e_book'] }}" target="_blank">E-Book</a>
                                        @endif
                                    </td>
                                    <td class="text-center">
                                        <a class="btn btn-success btn-sm" href="{{ route('admin.books.edit', $book['id']) }}">
                                            <i class="fas fa-edit"></i>
                                        </a>
                                        {{--<a class="btn btn-danger btn-sm" href="javascript:void(0);" onclick="deleteBook({{ $book['id'] }})">
                                            <i class="fas fa-trash"></i>
                                        </a>--}}
                                    </td>
                                </tr>
                            @endforeach
                            </tbody>
                            <tfoot>
                            <tr>
                                <th>No</th>
                                <th>Title</th>
                                <th>PDF</th>
                                <th>e-book</th>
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

{{--<div class="modal fade" id="deleteModal">
    <div class="modal-dialog">
        <form action="" method="POST">
            @method('DELETE')
            @csrf
            <div class="modal-content">
                <div class="modal-header">
                    <h4 class="modal-title">Delete Book</h4>
                    <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-sm-12">
                            <p>Are you sure to delete this book?</p>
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
<!-- /.modal -->--}}
@endsection

@section('script')
<!-- page script -->
<script type="text/javascript">
    $(function () {
        $("#books").DataTable({
            "columnDefs": [
                { "orderable": false, "targets": [2, 3, 4] },
                { "searchable": false, "targets": [0, 2, 3, 4] }
            ],
            "lengthMenu": [[50, 100, 200, 500], [50, 100, 200, 500]]
        })

        $('#deleteModal').on('hide.bs.modal', function() {
            $(this).find('form').attr('action', '')
        })
    })

    {{--function deleteBook(book_id) {
        $('#deleteModal').modal('show').find('form').attr('action', '{{ url('/admin/books') }}/' + id)
    }--}}
</script>
@endsection
