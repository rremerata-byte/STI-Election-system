<div class="panel" id="panel-view-feedback">
    <div class="panel-header">
        <h2>View Feedback</h2>
    </div>
    <div class="panel-body">
        <div class="feedback-management">
            <div class="feedback-view-section">
                <h3>View Voters Feedback</h3>
                @if($feedback->count() > 0)
                    <div class="feedback-cards-container">
                        @foreach($feedback as $item)
                            <div class="feedback-card">
                                <h4>{{ $item->user->name }}</h4>
                                <p><strong>Course:</strong> {{ $item->course ?? 'N/A' }}</p>
                                <p><strong>Feedback:</strong> {{ $item->message }}</p>
                                <small>{{ $item->created_at->format('M d, Y H:i') }}</small>
                            </div>
                        @endforeach
                    </div>
                @else
                    <div class="empty-state">
                        <p>No feedback available.</p>
                    </div>
                @endif
            </div>

            <div class="feedback-list-section">
                <h3>Feedback List</h3>
                @if($feedback->count() > 0)
                    <div class="feedback-table-container">
                        <table class="feedback-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Course</th>
                                    <th>Feedback</th>
                                    <th>Date Submitted</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach($feedback as $item)
                                    <tr>
                                        <td>{{ $item->user->name }}</td>
                                        <td>{{ $item->course ?? 'N/A' }}</td>
                                        <td>{{ strlen($item->message) > 100 ? substr($item->message, 0, 100) . '...' : $item->message }}</td>
                                        <td>{{ $item->created_at->format('M d, Y') }}</td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    </div>
                @else
                    <div class="empty-state">
                        <p>No feedback found.</p>
                    </div>
                @endif
            </div>
        </div>
    </div>
</div>

