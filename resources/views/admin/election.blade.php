<div class="panel" id="panel-election-setup">
    <div class="panel-header">
        <h2>Election Setup & Management</h2>
    </div>
    <div class="panel-body">
        <div class="election-management">
            <form action="{{ route('admin.election.store') }}" method="POST" class="election-form" id="election-form">
                @csrf
                @method('POST')
                <h3 id="form-title">Create Election</h3>
                <div class="form-group">
                    <label for="electionName">Election Name</label>
                    <input type="text" id="electionName" name="electionName" required placeholder="Enter election name">
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="startDate">Start Date</label>
                        <input type="date" id="startDate" name="startDate" required>
                    </div>
                    <div class="form-group">
                        <label for="endDate">End Date</label>
                        <input type="date" id="endDate" name="endDate" required>
                    </div>
                    <div class="form-group">
                        <label for="startTime">Start Time</label>
                        <input type="time" id="startTime" name="startTime" required>
                    </div>
                    <div class="form-group">
                        <label for="endTime">End Time</label>
                        <input type="time" id="endTime" name="endTime" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="electionStatus">Status</label>
                    <select id="electionStatus" name="electionStatus" required>
                        <option value="draft">Draft</option>
                        <option value="active">Active</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
                <button type="submit" class="btn-primary" id="submit-btn">Create Election</button>
                <button type="button" class="btn-secondary" id="cancel-edit-btn" style="display:none;" onclick="resetElectionForm()">Cancel</button>
            </form>

            <div class="elections-list-section">
                <h3>Elections</h3>
                @if($elections->count() > 0)
                    <div class="elections-list">
                        @foreach($elections as $election)
                            <div class="election-card" data-election-id="{{ $election->id }}">
                                <h4>{{ $election->name }}</h4>
                                <p><strong>Status:</strong> {{ ucfirst($election->status) }}</p>
                                <p><strong>Start:</strong> {{ $election->start_date->format('M d, Y H:i') }}</p>
                                <p><strong>End:</strong> {{ $election->end_date->format('M d, Y H:i') }}</p>
                                <div style="display:flex; gap: 8px;">
                                    <button class="btn-small btn-info" onclick="editElection({{ $election->id }}, '{{ $election->name }}', '{{ $election->start_date->format('Y-m-d') }}', '{{ $election->start_date->format('H:i') }}', '{{ $election->end_date->format('Y-m-d') }}', '{{ $election->end_date->format('H:i') }}', '{{ $election->status }}')">Edit</button>
                                    <form action="{{ route('admin.election.destroy', $election) }}" method="POST" style="display:inline;">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="btn-small btn-danger">Delete</button>
                                    </form>
                                </div>
                            </div>
                        @endforeach
                    </div>
                @else
                    <div class="empty-state">
                        <p>No elections yet. Create one above.</p>
                    </div>
                @endif
            </div>
        </div>
    </div>
</div>

<script>
function editElection(id, name, startDate, startTime, endDate, endTime, status) {
    editingElectionId = id;
    document.getElementById('electionName').value = name;
    document.getElementById('startDate').value = startDate;
    document.getElementById('startTime').value = startTime;
    document.getElementById('endDate').value = endDate;
    document.getElementById('endTime').value = endTime;
    document.getElementById('electionStatus').value = status;
    
    const form = document.getElementById('election-form');
    form.action = '/admin/elections/' + id;
    form.method = 'POST';
    
    const methodInput = document.createElement('input');
    methodInput.type = 'hidden';
    methodInput.name = '_method';
    methodInput.value = 'PUT';
    const existingMethod = form.querySelector('input[name="_method"]');
    if (existingMethod) existingMethod.remove();
    form.appendChild(methodInput);
    
    document.getElementById('form-title').textContent = 'Edit Election';
    document.getElementById('submit-btn').textContent = 'Update Election';
    document.getElementById('cancel-edit-btn').style.display = 'inline-block';
    
    window.scrollTo(0, 0);
}

function resetElectionForm() {
    editingElectionId = null;
    const form = document.getElementById('election-form');
    form.action = '{{ route("admin.election.store") }}';
    form.method = 'POST';
    const methodInput = form.querySelector('input[name="_method"]');
    if (methodInput) methodInput.remove();
    
    form.reset();
    document.getElementById('form-title').textContent = 'Create Election';
    document.getElementById('submit-btn').textContent = 'Create Election';
    document.getElementById('cancel-edit-btn').style.display = 'none';
}
</script>

<style>
.btn-secondary {
    background-color: #6b7280;
    color: white;
    padding: 10px 16px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-weight: 600;
}
.btn-secondary:hover {
    background-color: #4b5563;
}
.btn-info {
    background-color: #3b82f6;
    color: white;
    padding: 6px 12px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
}
.btn-info:hover {
    background-color: #2563eb;
}
</style>


