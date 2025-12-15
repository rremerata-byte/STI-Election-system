// Sidebar toggle functionality
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('mainContent');

sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('expanded');
});

// Panel navigation functionality
const navLinks = document.querySelectorAll('.nav-link');
const panels = document.querySelectorAll('.panel');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links and panels
        navLinks.forEach(l => l.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        
        // Add active class to clicked link
        link.classList.add('active');
        
        // Show corresponding panel
        const panelId = `panel-${link.getAttribute('data-panel')}`;
        const targetPanel = document.getElementById(panelId);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }
        
        // Close sidebar on mobile after selection
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('open');
        }
    });
});

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        sidebar.classList.remove('collapsed');
        mainContent.classList.remove('expanded');
    }
});

// Logout functionality - redirect to Laravel logout route
function logout() {
    // Laravel handles logout via form submission, this is just a fallback
    const logoutForm = document.querySelector('form[action*="logout"]');
    if (logoutForm) {
        logoutForm.submit();
    }
}

// Initialize - ensure home panel is active on load
document.addEventListener('DOMContentLoaded', () => {
    const homePanel = document.getElementById('panel-home');
    const homeLink = document.querySelector('[data-panel="home"]');
    
    if (homePanel && homeLink) {
        homePanel.classList.add('active');
        homeLink.classList.add('active');
    }

    // All data handling is now fully server-side via Laravel forms.
    // Client-side localStorage logic is completely disabled.
});

// Election Management Functions
let elections = JSON.parse(localStorage.getItem('elections')) || [];
let editingElectionId = null;

function initializeElectionManagement() {
    const electionForm = document.getElementById('electionForm');
    
    if (electionForm) {
        electionForm.addEventListener('submit', handleElectionSubmit);
    }
    
    renderElections();
}

function handleElectionSubmit(e) {
    e.preventDefault();
    
    const formData = {
        id: editingElectionId || Date.now().toString(),
        name: document.getElementById('electionName').value.trim(),
        startDate: document.getElementById('startDate').value,
        endDate: document.getElementById('endDate').value,
        startTime: document.getElementById('startTime').value,
        endTime: document.getElementById('endTime').value,
        status: document.getElementById('electionStatus').value,
        createdAt: editingElectionId ? elections.find(e => e.id === editingElectionId)?.createdAt : new Date().toISOString()
    };
    
    // Validate dates
    if (new Date(formData.startDate) >= new Date(formData.endDate)) {
        alert('End date must be after start date');
        return;
    }
    if (new Date(formData.startTime) >= new Date(formData.endTime)) {
        alert('End Time must be after start Time');
        return;
    }
    
    if (editingElectionId) {
        const index = elections.findIndex(e => e.id === editingElectionId);
        if (index !== -1) {
            elections[index] = formData;
        }
    } else {
        elections.push(formData);
    }
    
    localStorage.setItem('elections', JSON.stringify(elections));
    
    // Reset form
    document.getElementById('electionForm').reset();
    editingElectionId = null;
    document.getElementById('electionForm').querySelector('button[type="submit"]').textContent = 'Create Election';
    
    renderElections();
    updateHomeStats();
    updateElectionDropdowns();
    updateResultElectionFilter();
    renderResults();
}

function renderElections() {
    const electionsList = document.getElementById('electionsList');
    const noElections = document.getElementById('noElections');
    
    if (!electionsList) return;
    
    if (elections.length === 0) {
        electionsList.style.display = 'none';
        if (noElections) noElections.style.display = 'block';
        return;
    }
    
    electionsList.style.display = 'grid';
    if (noElections) noElections.style.display = 'none';
    
    electionsList.innerHTML = elections.map(election => createElectionCard(election)).join('');
    
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const electionId = e.target.closest('.election-card').dataset.electionId;
            deleteElection(electionId);
        });
    });
}

function createElectionCard(election) {
    const startDate = new Date(election.startDate).toLocaleDateString();
    const endDate = new Date(election.endDate).toLocaleDateString();

    return `
        <div class="election-card" data-election-id="${election.id}">
            <div class="election-card-header">
                <h4>${escapeHtml(election.name)}</h4>
                <span class="election-status ${election.status}">${election.status}</span>
            </div>
            <div class="election-card-body">
                <p><strong>Start Date:</strong> ${startDate}</p>
                <p><strong>End Date:</strong> ${endDate}</p>
                <p><strong>Start Time:</strong> ${election.startTime}</p>
                <p><strong>End Time:</strong> ${election.endTime}</p>
            </div> 
            <div class="election-card-actions">
                <button class="btn-small btn-delete">Delete</button>
            </div>
        </div>
    `;
}



function deleteElection(electionId) {
    if (!confirm('Are you sure you want to delete this election? This action cannot be undone.')) {
        return;
    }
    
    elections = elections.filter(e => e.id !== electionId);
    localStorage.setItem('elections', JSON.stringify(elections));
    
    // Also delete candidates associated with this election
    candidates = candidates.filter(c => c.electionId !== electionId);
    localStorage.setItem('candidates', JSON.stringify(candidates));
    
    renderElections();
    updateElectionDropdowns();
    renderCandidates();
    updateResultElectionFilter();
    renderResults();
    renderVoters();
    updateHomeStats();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function updateHomeStats() {
    const activeElections = elections.filter(e => e.status === 'active').length;
    const statValue = document.querySelector('.stat-card:first-child .stat-value');
    if (statValue) {
        statValue.textContent = activeElections;
    }
    
    // Update candidate count
    const candidates = JSON.parse(localStorage.getItem('candidates')) || [];
    const candidateStat = document.querySelectorAll('.stat-card')[1]?.querySelector('.stat-value');
    if (candidateStat) {
        candidateStat.textContent = candidates.length;
    }
    
    // Update voter count
    const voters = JSON.parse(localStorage.getItem('voters')) || [];
    const voterStat = document.querySelectorAll('.stat-card')[2]?.querySelector('.stat-value');
    if (voterStat) {
        voterStat.textContent = voters.length;
    }
    
    // Update feedback count
    const feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || [];
    const feedbackStat = document.querySelectorAll('.stat-card')[3]?.querySelector('.stat-value');
    if (feedbackStat) {
        feedbackStat.textContent = feedbacks.length;
    }
}

// Candidate Management Functions
let candidates = JSON.parse(localStorage.getItem('candidates')) || [];

function initializeCandidateManagement() {
    const candidateForm = document.getElementById('candidateForm');
    const electionFilter = document.getElementById('electionFilter');
    
    if (candidateForm) {
        candidateForm.addEventListener('submit', handleCandidateSubmit);
    }
    
    if (electionFilter) {
        electionFilter.addEventListener('change', () => {
            renderCandidates();
        });
    }
    
    updateElectionDropdowns();
    renderCandidates();
}

function updateElectionDropdowns() {
    const candidateElectionSelect = document.getElementById('candidateElection');
    const electionFilterSelect = document.getElementById('electionFilter');
    
    if (candidateElectionSelect) {
        candidateElectionSelect.innerHTML = '<option value="">Select Election</option>';
        elections.forEach(election => {
            const option = document.createElement('option');
            option.value = election.id;
            option.textContent = election.name;
            candidateElectionSelect.appendChild(option);
        });
    }
    
    if (electionFilterSelect) {
        const currentValue = electionFilterSelect.value;
        electionFilterSelect.innerHTML = '<option value="all">All Elections</option>';
        elections.forEach(election => {
            const option = document.createElement('option');
            option.value = election.id;
            option.textContent = election.name;
            electionFilterSelect.appendChild(option);
        });
        electionFilterSelect.value = currentValue || 'all';
    }
}

function handleCandidateSubmit(e) {
    e.preventDefault();
    
    const formData = {
        id: Date.now().toString(),
        name: document.getElementById('candidateName').value.trim(),
        electionId: document.getElementById('candidateElection').value,
        party: document.getElementById('candidateParty').value.trim() || null,
        votes: 0,
        createdAt: new Date().toISOString()
    };
    
    if (!formData.electionId) {
        alert('Please select an election');
        return;
    }
    
    candidates.push(formData);
    localStorage.setItem('candidates', JSON.stringify(candidates));
    
    // Reset form
    document.getElementById('candidateForm').reset();
    
    renderCandidates();
    updateHomeStats();
    renderResults();
}

function renderCandidates() {
    const candidatesList = document.getElementById('candidatesList');
    const noCandidates = document.getElementById('noCandidates');
    const electionFilter = document.getElementById('electionFilter');
    
    if (!candidatesList) return;
    
    const filterValue = electionFilter ? electionFilter.value : 'all';
    const filteredCandidates = filterValue === 'all' 
        ? candidates 
        : candidates.filter(c => c.electionId === filterValue);
    
    if (filteredCandidates.length === 0) {
        candidatesList.style.display = 'none';
        if (noCandidates) noCandidates.style.display = 'block';
        return;
    }
    
    candidatesList.style.display = 'grid';
    if (noCandidates) noCandidates.style.display = 'none';
    
    candidatesList.innerHTML = filteredCandidates.map(candidate => createCandidateCard(candidate)).join('');
    
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const candidateId = e.target.closest('.candidate-card').dataset.candidateId;
            deleteCandidate(candidateId);
        });
    });
}

function createCandidateCard(candidate) {
    const election = elections.find(e => e.id === candidate.electionId);
    const electionName = election ? election.name : 'Unknown Election';
    
    return `
        <div class="candidate-card" data-candidate-id="${candidate.id}">
            <div class="candidate-card-header">
                <h4>${escapeHtml(candidate.name)}</h4>
            </div>
            <div class="candidate-card-body">
                <p><strong>Election:</strong> ${escapeHtml(electionName)}</p>
                ${candidate.party ? `<p><strong>Party:</strong> ${escapeHtml(candidate.party)}</p>` : ''}
                <p><strong>Votes:</strong> ${candidate.votes || 0}</p>
            </div>
            <div class="candidate-card-actions">
                <button class="btn-small btn-delete">Delete</button>
            </div>
        </div>
    `;
}

function deleteCandidate(candidateId) {
    if (!confirm('Are you sure you want to delete this candidate?')) {
        return;
    }
    
    candidates = candidates.filter(c => c.id !== candidateId);
    localStorage.setItem('candidates', JSON.stringify(candidates));
    renderCandidates();
    updateHomeStats();
    renderResults();
}

// Results View Functions
function initializeResultsView() {
    const resultElectionFilter = document.getElementById('resultElectionFilter');
    
    if (resultElectionFilter) {
        resultElectionFilter.addEventListener('change', () => {
            renderResults();
        });
    }
    
    updateResultElectionFilter();
    renderResults();
}

function updateResultElectionFilter() {
    const resultElectionFilter = document.getElementById('resultElectionFilter');
    
    if (resultElectionFilter) {
        const currentValue = resultElectionFilter.value;
        resultElectionFilter.innerHTML = '<option value="all">All Elections</option>';
        elections.forEach(election => {
            const option = document.createElement('option');
            option.value = election.id;
            option.textContent = election.name;
            resultElectionFilter.appendChild(option);
        });
        resultElectionFilter.value = currentValue || 'all';
    }
}

function renderResults() {
    const resultsList = document.getElementById('resultsList');
    const noResults = document.getElementById('noResults');
    const resultElectionFilter = document.getElementById('resultElectionFilter');
    
    if (!resultsList) return;
    
    const filterValue = resultElectionFilter ? resultElectionFilter.value : 'all';
    const filteredElections = filterValue === 'all' 
        ? elections 
        : elections.filter(e => e.id === filterValue);
    
    if (filteredElections.length === 0) {
        resultsList.style.display = 'none';
        if (noResults) noResults.style.display = 'block';
        return;
    }
    
    resultsList.style.display = 'grid';
    if (noResults) noResults.style.display = 'none';
    
    resultsList.innerHTML = filteredElections.map(election => createResultCard(election)).join('');
}

function createResultCard(election) {
    const electionCandidates = candidates.filter(c => c.electionId === election.id);
    const totalVotes = electionCandidates.reduce((sum, c) => sum + (c.votes || 0), 0);
    
    // Sort candidates by votes (descending)
    const sortedCandidates = [...electionCandidates].sort((a, b) => (b.votes || 0) - (a.votes || 0));
    
    let candidatesHtml = '';
    if (sortedCandidates.length === 0) {
        candidatesHtml = '<p class="no-candidates">No candidates for this election.</p>';
    } else {
        const maxVotes = sortedCandidates.length > 0 ? (sortedCandidates[0].votes || 0) : 0;
        candidatesHtml = sortedCandidates.map(candidate => {
            const votes = candidate.votes || 0;
            const percentage = totalVotes > 0 ? ((votes / totalVotes) * 100).toFixed(1) : 0;
            const isWinner = maxVotes > 0 && votes === maxVotes;
            
            return `
                <div class="result-item ${isWinner ? 'winner' : ''}">
                    <div class="result-candidate-info">
                        <div class="result-candidate-name">
                            ${escapeHtml(candidate.name)}
                            ${isWinner ? '<span class="winner-badge">🏆 Winner</span>' : ''}
                        </div>
                        ${candidate.party ? `<div class="result-candidate-party">${escapeHtml(candidate.party)}</div>` : ''}
                    </div>
                    <div class="result-votes-info">
                        <div class="result-votes">
                            <span class="votes-count">${votes}</span>
                            <span class="votes-label">votes</span>
                        </div>
                        <div class="result-percentage">${percentage}%</div>
                    </div>
                    <div class="result-progress-bar">
                        <div class="result-progress-fill" style="width: ${percentage}%"></div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    return `
        <div class="result-card">
            <div class="result-card-header">
                <h4>${escapeHtml(election.name)}</h4>
                <span class="election-status ${election.status}">${election.status}</span>
            </div>
            <div class="result-card-body">
                <div class="result-summary">
                    <div class="result-summary-item">
                        <strong>Total Votes:</strong> ${totalVotes}
                    </div>
                    <div class="result-summary-item">
                        <strong>Candidates:</strong> ${electionCandidates.length}
                    </div>
                </div>
                <div class="result-candidates">
                    ${candidatesHtml}
                </div>
            </div>
        </div>
    `;
}

// Voters Management Functions
let voters = JSON.parse(localStorage.getItem('voters')) || [];

// Initialize with sample data if no voters exist
if (voters.length === 0) {
    voters = [
        {
            id: '2025-00789',
            name: 'Princess',
            email: 'princessAbian@gmail.com',
            address: 'Anomar Surigao City',
            phone: '09703738294',
            status: 'Pending',
            votes: {},
            createdAt: new Date().toISOString()
        },
        {
            id: '2025-00790',
            name: 'Angie',
            email: 'angie.cainoy@school.edu.ph',
            address: 'kaskag Surigao City',
            phone: '09692468709',
            status: 'Approved',
            votes: {},
            createdAt: new Date().toISOString()
        }
    ];
    localStorage.setItem('voters', JSON.stringify(voters));
}

function initializeVotersView() {
    renderVoters();
}

function handleVoterSubmit(e) {
    e.preventDefault();
    
    const voterId = document.getElementById('voterId').value.trim();
    
    // Check if voter ID already exists
    if (voters.find(v => v.id === voterId)) {
        alert('Voter ID already exists. Please use a different ID.');
        return;
    }
    
    const formData = {
        id: voterId,
        name: document.getElementById('voterName').value.trim(),
        email: document.getElementById('voterEmail').value.trim() || '',
        phone: document.getElementById('voterPhone').value.trim() || '',
        address: document.getElementById('voterAddress').value.trim() || '',
        status: 'Pending', // Default status
        votes: {}, // Object to store votes: { electionId: candidateId }
        createdAt: new Date().toISOString()
    };
    
    voters.push(formData);
    localStorage.setItem('voters', JSON.stringify(voters));
    
    // Reset form
    document.getElementById('voterForm').reset();
    
    renderVoters();
    updateHomeStats();
}

function renderVoters() {
    const votersTableBody = document.getElementById('votersTableBody');
    const noVoters = document.getElementById('noVoters');
    
    if (!votersTableBody) return;
    
    if (voters.length === 0) {
        votersTableBody.innerHTML = '';
        if (noVoters) noVoters.style.display = 'block';
        return;
    }
    
    if (noVoters) noVoters.style.display = 'none';
    
    votersTableBody.innerHTML = voters.map(voter => createVoterRow(voter)).join('');
    
    document.querySelectorAll('.btn-status').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const voterId = e.target.dataset.voterId;
            const status = e.target.dataset.status;
            setVoterStatus(voterId, status);
        });
    });
}

function createVoterRow(voter) {
    const statusClass = voter.status === 'Approved' ? 'approved' : 'pending';
    const approvedActive = voter.status === 'Approved' ? ' active' : '';
    const pendingActive = voter.status === 'Pending' ? ' active' : '';
    
    return `
        <tr>
            <td>${escapeHtml(voter.id)}</td>
            <td>${escapeHtml(voter.name)}</td>
            <td>${escapeHtml(voter.email || '-')}</td>
            <td>${escapeHtml(voter.address || '-')}</td>
            <td>${escapeHtml(voter.phone || '-')}</td>
            <td><span class="status-badge ${statusClass}">${escapeHtml(voter.status || 'Pending')}</span></td>
            <td class="status-actions">
                <button class="btn-status approved${approvedActive}" data-voter-id="${voter.id}" data-status="Approved">Approved</button>
                <button class="btn-status pending${pendingActive}" data-voter-id="${voter.id}" data-status="Pending">Pending</button>
            </td>
        </tr>
    `;
}

function setVoterStatus(voterId, status) {
    const voter = voters.find(v => v.id === voterId);
    if (!voter || voter.status === status) return;

    voter.status = status;
    localStorage.setItem('voters', JSON.stringify(voters));

    renderVoters();
    updateHomeStats();
}

function deleteVoter(voterId) {
    if (!confirm('Are you sure you want to delete this voter?')) {
        return;
    }
    
    const voter = voters.find(v => v.id === voterId);
    if (voter && voter.votes) {
        // Remove votes from candidates
        Object.keys(voter.votes).forEach(electionId => {
            const candidateId = voter.votes[electionId];
            const candidate = candidates.find(c => c.id === candidateId);
            if (candidate && candidate.votes > 0) {
                candidate.votes--;
            }
        });
        localStorage.setItem('candidates', JSON.stringify(candidates));
    }
    
    voters = voters.filter(v => v.id !== voterId);
    localStorage.setItem('voters', JSON.stringify(voters));
    
    renderVoters();
    updateHomeStats();
    renderResults();
}

// Feedback Management Functions
let feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || [];

// Initialize with sample data if no feedback exists
if (feedbacks.length === 0) {
    feedbacks = [
        {
            id: '1',
            name: 'Angie Cainoy',
            yearCourse: 'BSIS - 3A',
            feedback: 'The voting system was easy to use',
            dateSubmitted: 'Oct 6, 2025',
            createdAt: new Date('2025-10-06').toISOString()
        }
    ];
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
}

function initializeFeedbackView() {
    renderFeedback();
    renderFeedbackCards();
}

function renderFeedback() {
    const feedbackTableBody = document.getElementById('feedbackTableBody');
    const noFeedback = document.getElementById('noFeedback');
    
    if (!feedbackTableBody) return;
    
    if (feedbacks.length === 0) {
        feedbackTableBody.innerHTML = '';
        if (noFeedback) noFeedback.style.display = 'block';
        return;
    }
    
    if (noFeedback) noFeedback.style.display = 'none';
    
    feedbackTableBody.innerHTML = feedbacks.map(feedback => createFeedbackRow(feedback)).join('');
}

function createFeedbackRow(feedback) {
    return `
        <tr>
            <td>${escapeHtml(feedback.name)}</td>
            <td>${escapeHtml(feedback.yearCourse)}</td>
            <td>${escapeHtml(feedback.feedback)}</td>
            <td>${escapeHtml(feedback.dateSubmitted)}</td>
        </tr>
    `;
}

function renderFeedbackCards() {
    const feedbackCardsContainer = document.getElementById('feedbackCardsContainer');
    const noFeedbackCards = document.getElementById('noFeedbackCards');
    
    if (!feedbackCardsContainer) return;
    
    if (feedbacks.length === 0) {
        feedbackCardsContainer.style.display = 'none';
        if (noFeedbackCards) noFeedbackCards.style.display = 'block';
        return;
    }
    
    feedbackCardsContainer.style.display = 'grid';
    if (noFeedbackCards) noFeedbackCards.style.display = 'none';
    
    feedbackCardsContainer.innerHTML = feedbacks.map(feedback => createFeedbackCard(feedback)).join('');
}

function createFeedbackCard(feedback) {
    return `
        <div class="feedback-card">
            <div class="feedback-card-header">
                <div class="feedback-card-user">
                    <h4>${escapeHtml(feedback.name)}</h4>
                    <span class="feedback-year-course">${escapeHtml(feedback.yearCourse)}</span>
                </div>
                <span class="feedback-date">${escapeHtml(feedback.dateSubmitted)}</span>
            </div>
            <div class="feedback-card-body">
                <p>${escapeHtml(feedback.feedback)}</p>
            </div>
        </div>
    `;
}

function showVoteModal(voterId, electionId) {
    // This would show a modal to select a candidate
    // For simplicity, we'll use a prompt/select approach
    const election = elections.find(e => e.id === electionId);
    if (!election) return;
    
    const electionCandidates = candidates.filter(c => c.electionId === electionId);
    if (electionCandidates.length === 0) {
        alert('No candidates available for this election.');
        return;
    }
    
    const candidateOptions = electionCandidates.map(c => `${c.name}${c.party ? ` (${c.party})` : ''}`).join('\n');
    const candidateNames = electionCandidates.map(c => c.name);
    
    // Create a simple selection interface
    const candidateSelect = document.createElement('select');
    candidateSelect.className = 'candidate-select-modal';
    candidateSelect.innerHTML = '<option value="">Select Candidate</option>' + 
        electionCandidates.map(c => `<option value="${c.id}">${escapeHtml(c.name)}${c.party ? ` (${escapeHtml(c.party)})` : ''}</option>`).join('');
    
    const modal = document.createElement('div');
    modal.className = 'vote-modal';
    modal.innerHTML = `
        <div class="vote-modal-content">
            <h3>Cast Vote for ${escapeHtml(election.name)}</h3>
            <p>Select a candidate:</p>
            ${candidateSelect.outerHTML}
            <div class="vote-modal-actions">
                <button class="btn-primary" id="confirmVote">Vote</button>
                <button class="btn-secondary" id="cancelVote">Cancel</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const confirmBtn = modal.querySelector('#confirmVote');
    const cancelBtn = modal.querySelector('#cancelVote');
    const select = modal.querySelector('select');
    
    confirmBtn.addEventListener('click', () => {
        const candidateId = select.value;
        if (!candidateId) {
            alert('Please select a candidate.');
            return;
        }
        
        recordVote(voterId, electionId, candidateId);
        document.body.removeChild(modal);
    });
    
    cancelBtn.addEventListener('click', () => {
        document.body.removeChild(modal);
    });
}

function recordVote(voterId, electionId, candidateId) {
    const voter = voters.find(v => v.id === voterId);
    if (!voter) return;
    
    // Check if voter already voted in this election
    if (voter.votes && voter.votes[electionId]) {
        // Remove previous vote
        const prevCandidateId = voter.votes[electionId];
        const prevCandidate = candidates.find(c => c.id === prevCandidateId);
        if (prevCandidate && prevCandidate.votes > 0) {
            prevCandidate.votes--;
        }
    }
    
    // Record new vote
    if (!voter.votes) voter.votes = {};
    voter.votes[electionId] = candidateId;
    
    // Update candidate vote count
    const candidate = candidates.find(c => c.id === candidateId);
    if (candidate) {
        candidate.votes = (candidate.votes || 0) + 1;
    }
    
    localStorage.setItem('voters', JSON.stringify(voters));
    localStorage.setItem('candidates', JSON.stringify(candidates));
    
    renderVoters();
    renderResults();
    updateHomeStats();
}