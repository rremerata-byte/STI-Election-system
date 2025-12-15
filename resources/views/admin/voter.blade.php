<div class="panel" id="panel-view-voters">
    <div class="panel-header">
        <h2>View Voters</h2>
    </div>
    <div class="panel-body">
        <div class="voters-management">
            <div class="voters-list-section">
                <h3>Voters List</h3>
                @if($voters->count() > 0)
                    <div class="voters-table-container">
                        <table class="voters-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Vote Count</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach($voters as $voter)
                                    <tr>
                                        <td>{{ $voter->id }}</td>
                                        <td>{{ $voter->name }}</td>
                                        <td>{{ $voter->email }}</td>
                                        <td>{{ $voter->votes_count }}</td>
                                        <td>
                                            <form action="{{ route('admin.voter.delete-votes', $voter) }}" method="POST" style="display:inline;">
                                                @csrf
                                                @method('DELETE')
                                                <button type="submit" class="btn-small btn-danger">
                                                    Delete Votes
                                                </button>
                                            </form>
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    </div>
                @else
                    <div class="empty-state">
                        <p>No voters found.</p>
                    </div>
                @endif
            </div>
        </div>
    </div>
</div>

