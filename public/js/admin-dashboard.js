// Admin Dashboard Functions
async function loadDashboardStats() {
    try {
        const elections = await getElections();
        const candidates = await getCandidates();
        
        const totalVoters = new Set();
        let totalVotes = 0;

        for (let election of elections) {
            const results = await getOverallResults(election.id);
            for (let position in results) {
                totalVotes += results[position].total_votes;
            }
        }

        return {
            activeElections: elections.filter(e => e.status === 'active').length,
            totalCandidates: candidates.length,
            totalVoters: totalVotes,
            totalElections: elections.length,
        };
    } catch (error) {
        console.error('Error loading dashboard stats:', error);
        return {};
    }
}

async function loadElections() {
    try {
        const elections = await getElections();
        const electionsList = document.getElementById('electionsList');
        const noElections = document.getElementById('noElections');

        if (elections.length === 0) {
            electionsList.style.display = 'none';
            noElections.style.display = 'block';
            return;
        }

        electionsList.innerHTML = elections.map(election => `
            <div class="election-card">
                <div class="election-card-header">
                    <h4>${election.name}</h4>
                    <span class="election-status ${election.status}">${election.status.toUpperCase()}</span>
                </div>
                <div class="election-card-body">
                    <p><strong>Start:</strong> ${new Date(election.start_date).toLocaleString()}</p>
                    <p><strong>End:</strong> ${new Date(election.end_date).toLocaleString()}</p>
                    <p><strong>Candidates:</strong> ${election.candidates.length}</p>
                </div>
                <div class="election-card-actions">
                    <button class="btn-primary" onclick="editElection(${election.id})">Edit</button>
                    <button class="btn-secondary" onclick="deleteElection(${election.id})">Delete</button>
                </div>
            </div>
        `).join('');

        noElections.style.display = 'none';
        electionsList.style.display = 'grid';
    } catch (error) {
        console.error('Error loading elections:', error);
    }
}

async function editElection(id) {
    alert('Edit functionality will be implemented');
}

async function loadCandidates() {
    try {
        const candidates = await getCandidates();
        const candidatesList = document.getElementById('candidatesList');
        const noCandidates = document.getElementById('noCandidates');

        if (candidates.length === 0) {
            candidatesList.style.display = 'none';
            noCandidates.style.display = 'block';
            return;
        }

        const grouped = {};
        candidates.forEach(candidate => {
            if (!grouped[candidate.position]) {
                grouped[candidate.position] = [];
            }
            grouped[candidate.position].push(candidate);
        });

        candidatesList.innerHTML = Object.entries(grouped).map(([position, candidates]) => `
            <div>
                <h4 style="margin-bottom: 10px; color: #333; font-weight: 600;">${position}</h4>
                <div style="display: grid; gap: 10px;">
                    ${candidates.map(candidate => `
                        <div class="candidate-card">
                            <div class="candidate-card-header">
                                <h5>${candidate.name}</h5>
                            </div>
                            <div class="candidate-card-body">
                                <p><strong>Position:</strong> ${candidate.position}</p>
                                <p><strong>Party:</strong> ${candidate.party || 'N/A'}</p>
                            </div>
                            <div class="candidate-card-actions">
                                <button class="btn-small btn-delete" onclick="deleteCandidate(${candidate.id})">Delete</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('<div style="margin: 20px 0; border-top: 1px solid #f0f0f0;"></div>');

        noCandidates.style.display = 'none';
        candidatesList.style.display = 'block';
    } catch (error) {
        console.error('Error loading candidates:', error);
    }
}

async function loadResults() {
    try {
        const elections = await getElections();
        const resultsList = document.getElementById('resultsList');
        const noResults = document.getElementById('noResults');

        if (elections.length === 0) {
            resultsList.style.display = 'none';
            noResults.style.display = 'block';
            return;
        }

        let html = '';
        for (let election of elections) {
            const results = await getOverallResults(election.id);
            html += `<div class="result-card">
                <div class="result-card-header">
                    <h4>${election.name}</h4>
                </div>
                <div class="result-card-body">`;

            for (let position in results) {
                const positionResults = results[position];
                html += `<div style="margin-bottom: 30px;">
                    <h5 style="color: #333; margin-bottom: 15px;">${position}</h5>
                    <div class="result-candidates">`;

                positionResults.candidates.forEach((candidate, index) => {
                    html += `
                        <div class="result-item ${index === 0 ? 'winner' : ''}">
                            <div class="result-candidate-info">
                                <div class="result-candidate-name">
                                    ${candidate.name}
                                    ${index === 0 ? '<span class="winner-badge">WINNER</span>' : ''}
                                </div>
                                <div class="result-candidate-party">${candidate.party || 'N/A'}</div>
                            </div>
                            <div class="result-votes-info">
                                <div class="result-votes">
                                    <span class="votes-count">${candidate.votes}</span>
                                    <span class="votes-label">votes</span>
                                </div>
                                <div class="result-percentage">${candidate.percentage}%</div>
                            </div>
                            <div class="result-progress-bar">
                                <div class="result-progress-fill" style="width: ${candidate.percentage}%"></div>
                            </div>
                        </div>
                    `;
                });

                html += `</div></div>`;
            }

            html += `</div></div>`;
        }

        resultsList.innerHTML = html;
        noResults.style.display = 'none';
        resultsList.style.display = 'grid';
    } catch (error) {
        console.error('Error loading results:', error);
    }
}

async function loadVoters() {
    const tbody = document.getElementById('votersTableBody');
    const noVoters = document.getElementById('noVoters');
    
    try {
        console.log('Fetching voters...');
        
        const response = await fetch('/api/users', {
            method: 'GET',
            headers: {
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            credentials: 'same-origin'
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const users = await response.json();
        console.log('Voters loaded:', users);
        
        if (!users || users.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 20px;">No voters found</td></tr>';
            return;
        }
        
        // Render table rows
        tbody.innerHTML = users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="badge badge-success">${user.role}</span></td>
                <td id="vote-count-${user.id}">Loading...</td>
                <td>
                    <button class="btn-small btn-info" onclick="viewUserVotes(${user.id}, '${user.name.replace(/'/g, "\\'")}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                    <button class="btn-small btn-danger" onclick="deleteUserVotes(${user.id}, '${user.name.replace(/'/g, "\\'")}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </td>
            </tr>
        `).join('');
        
        // Load vote counts
        await loadUserVoteCounts(users);
        
    } catch (error) {
        console.error('Error loading voters:', error);
        tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 20px; color: red;">Error: ${error.message}</td></tr>`;
    }
}

async function loadUserVoteCounts(users) {
    try {
        const elections = await getActiveElections();
        if (!elections || elections.length === 0) {
            // No active elections, set all counts to 0
            users.forEach(user => {
                const countElement = document.getElementById(`vote-count-${user.id}`);
                if (countElement) countElement.textContent = '0';
            });
            return;
        }
        
        const response = await fetch(`/api/votes/election/${elections[0].id}`, {
            headers: {
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                'Accept': 'application/json',
            }
        });
        
        if (response.ok) {
            const votes = await response.json();
            const voteCounts = {};
            
            // Count votes per user
            votes.forEach(vote => {
                voteCounts[vote.user_id] = (voteCounts[vote.user_id] || 0) + 1;
            });
            
            // Update counts in table
            users.forEach(user => {
                const countElement = document.getElementById(`vote-count-${user.id}`);
                if (countElement) {
                    countElement.textContent = voteCounts[user.id] || '0';
                }
            });
        } else {
            // Error fetching votes, set all to 0
            users.forEach(user => {
                const countElement = document.getElementById(`vote-count-${user.id}`);
                if (countElement) countElement.textContent = '0';
            });
        }
    } catch (error) {
        console.error('Error loading vote counts:', error);
        users.forEach(user => {
            const countElement = document.getElementById(`vote-count-${user.id}`);
            if (countElement) countElement.textContent = '-';
        });
    }
}

async function viewUserVotes(userId, userName) {
    try {
        const elections = await getActiveElections();
        if (!elections || elections.length === 0) {
            alert('No active elections found');
            return;
        }
        
        const response = await fetch(`/api/votes/election/${elections[0].id}`, {
            headers: {
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                'Accept': 'application/json',
            }
        });
        
        if (!response.ok) {
            alert('Error loading votes');
            return;
        }
        
        const allVotes = await response.json();
        const userVotes = allVotes.filter(v => v.user_id == userId);
        
        if (userVotes.length === 0) {
            alert(`${userName} has not voted yet.`);
            return;
        }
        
        let voteDetails = `Votes by ${userName}:\n\n`;
        userVotes.forEach(vote => {
            voteDetails += `• ${vote.position}: ${vote.candidate.name} (${vote.candidate.party})\n`;
        });
        
        alert(voteDetails);
        
    } catch (error) {
        console.error('Error viewing votes:', error);
        alert('Error loading vote details');
    }
}

async function deleteUserVotes(userId, userName) {
    if (!confirm(`Delete all votes from ${userName}?\n\nThis action cannot be undone.`)) {
        return;
    }
    
    try {
        const elections = await getActiveElections();
        if (!elections || elections.length === 0) {
            alert('No active elections found');
            return;
        }
        
        const response = await fetch(`/api/votes/election/${elections[0].id}`, {
            headers: {
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                'Accept': 'application/json',
            }
        });
        
        if (!response.ok) {
            alert('Error loading votes');
            return;
        }
        
        const allVotes = await response.json();
        const userVotes = allVotes.filter(v => v.user_id == userId);
        
        if (userVotes.length === 0) {
            alert(`${userName} has no votes to delete.`);
            return;
        }
        
        // Delete each vote
        let deletedCount = 0;
        for (let vote of userVotes) {
            try {
                const deleteResponse = await fetch(`/api/votes/${vote.id}`, {
                    method: 'DELETE',
                    headers: {
                        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                        'Accept': 'application/json',
                    }
                });
                if (deleteResponse.ok) deletedCount++;
            } catch (e) {
                console.error('Error deleting vote:', e);
            }
        }
        
        if (deletedCount > 0) {
            alert(`Successfully deleted ${deletedCount} vote(s) from ${userName}`);
            loadVoters(); // Reload the table
        } else {
            alert('Failed to delete votes');
        }
        
    } catch (error) {
        console.error('Error deleting votes:', error);
        alert('Error deleting votes');
    }
}

async function loadFeedback() {
    try {
        const allFeedback = await getAllFeedback();
        const feedbackContainer = document.getElementById('feedbackCardsContainer');
        const feedbackTable = document.getElementById('feedbackTableBody');

        if (allFeedback.length === 0) {
            feedbackContainer.style.display = 'none';
            document.getElementById('noFeedbackCards').style.display = 'block';
            feedbackTable.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 20px;">No feedback available</td></tr>';
            return;
        }

        feedbackContainer.innerHTML = allFeedback.map(feedback => `
            <div class="feedback-card">
                <div class="feedback-card-header">
                    <div class="feedback-card-user">
                        <h4>${feedback.user.name}</h4>
                        <div class="feedback-year-course">${feedback.year || ''} ${feedback.course || ''}</div>
                    </div>
                    <div class="feedback-date">${new Date(feedback.created_at).toLocaleDateString()}</div>
                </div>
                <div class="feedback-card-body">
                    <p>${feedback.message}</p>
                </div>
            </div>
        `).join('');

        feedbackTable.innerHTML = allFeedback.map(feedback => `
            <tr>
                <td>${feedback.user.name}</td>
                <td>${feedback.year || 'N/A'} - ${feedback.course || 'N/A'}</td>
                <td>${feedback.message.substring(0, 100)}...</td>
                <td>${new Date(feedback.created_at).toLocaleDateString()}</td>
            </tr>
        `).join('');

        document.getElementById('noFeedbackCards').style.display = 'none';
        feedbackContainer.style.display = 'grid';
    } catch (error) {
        console.error('Error loading feedback:', error);
    }
}

// Form submission handlers
document.addEventListener('DOMContentLoaded', function() {
    // Election form
    const electionForm = document.getElementById('electionForm');
    if (electionForm) {
        electionForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
                const formData = new FormData(electionForm);
                const data = Object.fromEntries(formData);
                await createElection({
                    name: data.electionName,
                    start_date: `${data.startDate} ${data.startTime}`,
                    end_date: `${data.endDate} ${data.endTime}`,
                    status: data.electionStatus,
                });
                electionForm.reset();
                loadElections();
                alert('Election created successfully!');
            } catch (error) {
                alert('Error creating election: ' + error.message);
            }
        });
    }

    // Candidate form
    const candidateForm = document.getElementById('candidateForm');
    if (candidateForm) {
        candidateForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
                const formData = new FormData(candidateForm);
                const data = Object.fromEntries(formData);
                await createCandidate({
                    election_id: data.candidateElection,
                    name: data.candidateName,
                    age: data.candidateAge,
                    course: data.candidateCourse,
                    position: data.candidatePosition,
                    party: data.candidateParty,
                });
                candidateForm.reset();
                loadCandidates();
                alert('Candidate added successfully!');
            } catch (error) {
                alert('Error adding candidate: ' + error.message);
            }
        });
    }

    // Load initial data
    loadElections();
    loadCandidates();
    loadVoters();
    loadResults();
    loadFeedback();
});
