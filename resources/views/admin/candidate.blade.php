<div class="panel" id="panel-candidate-management">
    <div class="panel-header">
        <h2>Candidate Management</h2>
    </div>
    <div class="panel-body">
        <div class="candidate-management">
            @if($elections->count() > 0)
                <form action="{{ route('admin.candidate.store') }}" method="POST" class="candidate-form" id="candidate-form">
                    @csrf
                    @method('POST')
                    <h3 id="form-title">Add Candidate</h3>
                    <div class="form-group">
                        <label for="candidateName">Candidate Name</label>
                        <input type="text" id="candidateName" name="candidateName" required placeholder="Enter candidate name">
                    </div>
                    <div class="form-group">
                        <label for="candidateAge">Age</label>
                        <input type="number" id="candidateAge" name="candidateAge" required placeholder="Enter age" min="18" max="100">
                    </div>
                    <div class="form-group">
                        <label for="candidateCourse">Course</label>
                        <input type="text" id="candidateCourse" name="candidateCourse" required placeholder="Enter course (e.g., BSIT - 4A)">
                    </div>
                    <div class="form-group">
                        <label for="candidatePosition">Running Position</label>
                        <select id="candidatePosition" name="candidatePosition" required>
                            <option value="">Select Position</option>
                            <option value="President">President</option>
                            <option value="Vice President">Vice President</option>
                            <option value="Secretary">Secretary</option>
                            <option value="Treasurer">Treasurer</option>
                            <option value="Auditor">Auditor</option>
                            <option value="P.I.O">P.I.O</option>
                            <option value="Business Manager">Business Manager</option>
                            <option value="Peace Officer">Peace Officer</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="candidateElection">Election</label>
                        <select id="candidateElection" name="candidateElection" required>
                            <option value="">Select Election</option>
                            @foreach($elections as $election)
                                <option value="{{ $election->id }}">{{ $election->name }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="candidateParty">Partylist</label>
                        <input type="text" id="candidateParty" name="candidateParty" required placeholder="Enter partylist (e.g., Mango, Apple)">
                    </div>
                    <button type="submit" class="btn-primary" id="submit-btn">Add Candidate</button>
                    <button type="button" class="btn-secondary" id="cancel-edit-btn" style="display:none;" onclick="resetCandidateForm()">Cancel</button>
                </form>
            @else
                <div class="empty-state" style="background-color: #fff3cd; padding: 20px; border-radius: 5px; margin: 20px 0;">
                    <h3>⚠️ No Elections Available</h3>
                    <p>Please create an election first before adding candidates.</p>
                    <p>Go to the "Election Setup & Management" section above to create an election.</p>
                </div>
            @endif

            <div class="candidates-list-section">
                <h3>Candidates</h3>
                @if($candidates->count() > 0)
                    <div class="candidates-list">
                        @foreach($candidates as $candidate)
                            <div class="candidate-card" data-candidate-id="{{ $candidate->id }}">
                                <h4>{{ $candidate->name }}</h4>
                                <p><strong>Position:</strong> {{ $candidate->position }}</p>
                                <p><strong>Age:</strong> {{ $candidate->age }}</p>
                                <p><strong>Course:</strong> {{ $candidate->course }}</p>
                                <p><strong>Party:</strong> {{ $candidate->party }}</p>
                                <p><strong>Election:</strong> {{ $candidate->election->name }}</p>
                                <div style="display:flex; gap: 8px;">
                                    <button class="btn-small btn-info" onclick="editCandidate({{ $candidate->id }}, '{{ addslashes($candidate->name) }}', {{ $candidate->age }}, '{{ addslashes($candidate->course) }}', '{{ $candidate->position }}', {{ $candidate->election_id }}, '{{ addslashes($candidate->party) }}')">Edit</button>
                                    <form action="{{ route('admin.candidate.destroy', $candidate) }}" method="POST" style="display:inline;">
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
                        <p>No candidates yet. Add one above.</p>
                    </div>
                @endif
            </div>
        </div>
    </div>
</div>

<script>
let editingCandidateId = null;

function editCandidate(id, name, age, course, position, electionId, party) {
    editingCandidateId = id;
    document.getElementById('candidateName').value = name;
    document.getElementById('candidateAge').value = age;
    document.getElementById('candidateCourse').value = course;
    document.getElementById('candidatePosition').value = position;
    document.getElementById('candidateElection').value = electionId;
    document.getElementById('candidateParty').value = party;
    
    const form = document.getElementById('candidate-form');
    form.action = '/admin/candidates/' + id;
    form.method = 'POST';
    
    const methodInput = document.createElement('input');
    methodInput.type = 'hidden';
    methodInput.name = '_method';
    methodInput.value = 'PUT';
    const existingMethod = form.querySelector('input[name="_method"]');
    if (existingMethod) existingMethod.remove();
    form.appendChild(methodInput);
    
    document.getElementById('form-title').textContent = 'Edit Candidate';
    document.getElementById('submit-btn').textContent = 'Update Candidate';
    document.getElementById('cancel-edit-btn').style.display = 'inline-block';
    
    window.scrollTo(0, 0);
}

function resetCandidateForm() {
    editingCandidateId = null;
    const form = document.getElementById('candidate-form');
    form.action = '{{ route("admin.candidate.store") }}';
    form.method = 'POST';
    const methodInput = form.querySelector('input[name="_method"]');
    if (methodInput) methodInput.remove();
    
    form.reset();
    document.getElementById('form-title').textContent = 'Add Candidate';
    document.getElementById('submit-btn').textContent = 'Add Candidate';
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


