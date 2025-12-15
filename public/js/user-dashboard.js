// User Dashboard JavaScript with Laravel API Integration
const sidebarLinks = document.querySelectorAll('.sidebar-link');
const mainHeader = document.getElementById('main-header');
const dashboardContent = document.getElementById('dashboard-content');
const votingView = document.getElementById('voting-view');
const confirmationView = document.getElementById('confirmation-view');
const electionsScheduleView = document.getElementById('elections-schedule-view');
const candidatesSearchView = document.getElementById('candidates-search-view');
const candidatesDetailsView = document.getElementById('candidate-details-view');
const resultsView = document.getElementById('results-view');
const yourVoteView = document.getElementById('your-vote-view');
const securityView = document.getElementById('security-view');
const feedbackView = document.getElementById('feedback-view');
const profileView = document.getElementById('profile-view');

const candidateSearchInput = document.getElementById('candidate-search-input');
const candidateSearchBtn = document.getElementById('candidate-search-btn');
const candidateDetailsBackBtn = document.getElementById('candidate-details-back-btn');
const changePasswordForm = document.getElementById('change-password-form');
const feedbackForm = document.getElementById('feedback-form');

// State
let currentElection = null;
let positionColors = {
    'President': '#8B0000',
    'Vice President': '#9932CC',
    'Secretary': '#38761D',
    'Treasurer': '#FF6700',
    'Auditor': '#008080',
    'P.I.O': '#00CED1',
    'P.I.O.': '#00CED1',
    'Business Manager': '#0c0c0c',
    'Peace Officer': '#A2D100',
};

// Helper Functions
function hideAllViews() {
    dashboardContent.classList.add('hidden');
    votingView.classList.add('hidden');
    confirmationView.classList.add('hidden');
    electionsScheduleView.classList.add('hidden');
    candidatesSearchView.classList.add('hidden');
    candidatesDetailsView.classList.add('hidden');
    resultsView.classList.add('hidden');
    yourVoteView.classList.add('hidden');
    securityView.classList.add('hidden');
    feedbackView.classList.add('hidden');
    profileView.classList.add('hidden');
}

function setSidebarActive(contentId) {
    sidebarLinks.forEach(l => l.classList.remove('active'));
    const activeLink = document.querySelector(`[data-content="${contentId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

function showMessage(text, isError = false) {
    const message = document.createElement('div');
    message.className = `fixed top-4 right-4 p-4 rounded-lg text-white shadow-lg z-50 ${isError ? 'bg-red-600' : 'bg-green-600'}`;
    message.textContent = text;
    document.body.appendChild(message);
    setTimeout(() => message.remove(), 3000);
}

// Render Voter Activity Chart
function renderVoterActivityChart(results) {
    const svg = document.getElementById('voter-activity-chart');
    if (!svg || !results) return;
    
    // Get positions and their vote counts
    const positions = Object.keys(results);
    const voteCounts = positions.map(pos => results[pos].total_votes || 0);
    
    if (positions.length === 0) {
        svg.innerHTML = '<text x="150" y="75" text-anchor="middle" fill="#9CA3AF" font-size="14">No data available</text>';
        return;
    }
    
    const maxVotes = Math.max(...voteCounts, 1);
    const width = 300;
    const height = 150;
    const padding = 20;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding - 20;
    
    // Calculate points for the polyline
    const step = positions.length > 1 ? chartWidth / (positions.length - 1) : chartWidth / 2;
    const points = voteCounts.map((votes, index) => {
        const x = positions.length > 1 ? padding + index * step : width / 2;
        const y = height - padding - (votes / maxVotes) * chartHeight;
        return `${x},${y}`;
    }).join(' ');
    
    // Clear and rebuild SVG
    svg.innerHTML = `
        ${positions.length > 1 ? `<polyline fill="none" stroke="#003399" stroke-width="3" points="${points}"/>` : ''}
        ${voteCounts.map((votes, index) => {
            const x = positions.length > 1 ? padding + index * step : width / 2;
            const y = height - padding - (votes / maxVotes) * chartHeight;
            return `<circle cx="${x}" cy="${y}" r="5" fill="#003399">
                <title>${positions[index]}: ${votes} votes</title>
            </circle>`;
        }).join('')}
        <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="#D1D5DB" stroke-width="1"/>
        ${voteCounts.map((votes, index) => {
            const x = positions.length > 1 ? padding + index * step : width / 2;
            return `<text x="${x}" y="${height - 5}" font-size="8" text-anchor="middle" fill="#6B7280">${positions[index].substring(0, 4)}</text>`;
        }).join('')}
    `;
}

// Render President Votes Chart
function renderPresidentVotesChart(results) {
    const svg = document.getElementById('president-votes-chart');
    const titleElement = document.getElementById('president-chart-title');
    
    if (!svg || !results) return;
    
    // Try to find President position, or use first available position
    let position = 'President';
    let positionData = results['President'];
    
    if (!positionData) {
        // Find first position with data
        const positions = Object.keys(results);
        if (positions.length > 0) {
            position = positions[0];
            positionData = results[position];
        } else {
            svg.innerHTML = '<text x="150" y="100" text-anchor="middle" fill="#9CA3AF" font-size="14">No data available</text>';
            if (titleElement) titleElement.textContent = 'Votes per Candidate';
            return;
        }
    }
    
    const candidates = positionData.candidates || [];
    
    if (candidates.length === 0) {
        svg.innerHTML = '<text x="150" y="100" text-anchor="middle" fill="#9CA3AF" font-size="14">No candidates yet</text>';
        if (titleElement) titleElement.textContent = `Votes per Candidate (${position})`;
        return;
    }
    
    // Update chart title
    if (titleElement) {
        titleElement.textContent = `Votes per Candidate (${position})`;
    }
    
    const maxVotes = Math.max(...candidates.map(c => c.votes), 1);
    const width = 300;
    const height = 200;
    const barWidth = 40;
    const padding = 30;
    const chartHeight = height - 60;
    
    // Calculate bar positions
    const spacing = Math.min((width - padding * 2) / candidates.length, 80);
    
    // Clear and rebuild SVG
    let svgContent = '';
    
    candidates.forEach((candidate, index) => {
        const barHeight = (candidate.votes / maxVotes) * chartHeight;
        const x = padding + index * spacing;
        const y = height - 40 - barHeight;
        
        svgContent += `
            <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" fill="#4285F4" rx="3"/>
            <text x="${x + barWidth/2}" y="${height - 25}" font-size="10" text-anchor="middle" fill="#374151">${candidate.name.split(' ')[0]}</text>
            <text x="${x + barWidth/2}" y="${y - 5}" font-size="10" text-anchor="middle" fill="#4285F4" font-weight="bold">${candidate.votes}</text>
        `;
    });
    
    // Add Y-axis labels
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
        const value = Math.round((maxVotes / steps) * i);
        const y = height - 40 - (chartHeight / steps) * i;
        svgContent += `<text x="10" y="${y}" font-size="10" fill="#6B7280">${value}</text>`;
    }
    
    // Add baseline
    svgContent += `<line x1="25" y1="${height - 40}" x2="${width - 10}" y2="${height - 40}" stroke="#D1D5DB" stroke-width="1"/>`;
    
    svg.innerHTML = svgContent;
}

// Load Dashboard Stats
async function loadDashboardStats() {
    try {
        const elections = await getActiveElections();
        console.log('Active elections:', elections);
        const allElections = await getElections();
        
        document.getElementById('active-elections').textContent = elections.length;
        
        // Populate election selector dropdown
        const selector = document.getElementById('election-selector');
        const selectorBox = document.getElementById('election-selector-box');
        
        if (elections.length > 0) {
            selector.innerHTML = '<option value="">Choose an election...</option>';
            elections.forEach(election => {
                const option = document.createElement('option');
                option.value = election.id;
                option.textContent = election.name;
                selector.appendChild(option);
            });
            selector.value = elections[0].id;
            selectorBox.style.display = 'block';
            
            currentElection = elections[0];
            
            // Handle election selection change
            selector.addEventListener('change', async (e) => {
                if (e.target.value) {
                    currentElection = elections.find(el => el.id == e.target.value);
                    
                    // Update charts for new election
                    const results = await getOverallResults(currentElection.id);
                    let totalVotes = 0;
                    for (let position in results) {
                        totalVotes += results[position].total_votes || 0;
                    }
                    document.getElementById('votes-cast').textContent = totalVotes;
                    document.getElementById('total-voters').textContent = Math.ceil(totalVotes / 8);
                    renderVoterActivityChart(results);
                    renderPresidentVotesChart(results);
                    
                    loadElectionsCards();
                }
            });
            
            const results = await getOverallResults(currentElection.id);
            
            let totalVotes = 0;
            for (let position in results) {
                totalVotes += results[position].total_votes || 0;
            }
            
            document.getElementById('votes-cast').textContent = totalVotes;
            document.getElementById('total-voters').textContent = Math.ceil(totalVotes / 8);
            
            // Render charts
            renderVoterActivityChart(results);
            renderPresidentVotesChart(results);
            
            loadElectionsCards();
        } else {
            selectorBox.style.display = 'none';
        }
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Load Elections Cards
async function loadElectionsCards() {
    try {
        const elections = await getActiveElections();
        console.log('Loading election cards for:', elections);
        const container = document.getElementById('election-list-container').querySelector('.space-y-4');
        
        if (elections.length === 0) {
            container.innerHTML = '<p class="text-gray-500">No active elections. Admin needs to create elections with "Active" status.</p>';
            return;
        }

        const election = elections[0];
        const candidates = await getCandidatesByElection(election.id);
        const uniquePositions = [...new Set(candidates.map(c => c.position))];
        
        container.innerHTML = uniquePositions.map(position => {
            const color = positionColors[position] || '#003399';
            const positionName = position.replace('P.I.O', 'P.I.O.');
            return `
                <div class="election-card bg-[${color}] text-white p-5 rounded-xl shadow-xl flex justify-between items-center transition transform hover:scale-[1.01]" style="background-color: ${color};" data-position="${position}">
                    <span class="text-xl font-semibold">${positionName} Election</span>
                    <button class="vote-btn bg-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-gray-200" style="color: ${color};" data-position="${position}">
                        Vote
                    </button>
                </div>
            `;
        }).join('');

        // Attach vote button listeners
        document.querySelectorAll('.vote-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const position = btn.getAttribute('data-position');
                startVoting(position);
            });
        });
    } catch (error) {
        console.error('Error loading elections:', error);
    }
}

// Start Voting Process
async function startVoting(position) {
    try {
        const candidates = await getCandidatesByElection(currentElection.id);
        const positionCandidates = candidates.filter(c => c.position === position);
        
        const color = positionColors[position] || '#003399';
        document.getElementById('voting-card').style.backgroundColor = color;
        document.getElementById('vote-position-title').textContent = position;
        
        const candidatesList = document.getElementById('candidates-list');
        candidatesList.innerHTML = positionCandidates.map(candidate => `
            <label class="candidate-radio-label">
                <input type="radio" name="candidate" value="${candidate.id}" class="candidate-radio" data-name="${candidate.name}" data-party="${candidate.party || 'Independent'}">
                <div>
                    <div class="text-xl font-bold">${candidate.name}</div>
                    <div class="text-sm opacity-80">${candidate.party || 'Independent'}</div>
                </div>
            </label>
        `).join('');
        
        window.currentVoting = { position, electionId: currentElection.id };
        hideAllViews();
        votingView.classList.remove('hidden');
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error loading candidates', true);
    }
}

// Submit Vote
document.getElementById('submit-vote-btn').addEventListener('click', async () => {
    const selected = document.querySelector('input[name="candidate"]:checked');
    if (!selected) {
        showMessage('Please select a candidate', true);
        return;
    }

    try {
        const { electionId, position } = window.currentVoting;
        await submitVote({
            election_id: electionId,
            candidate_id: selected.value,
            position: position,
        });

        votingView.classList.add('hidden');
        confirmationView.classList.remove('hidden');
        
        setTimeout(() => {
            showDashboardContent();
            loadDashboardStats();
        }, 2000);
    } catch (error) {
        console.error('Error:', error);
        showMessage(error.message || 'Error submitting vote', true);
    }
});

// Return to Dashboard
document.getElementById('return-dashboard-btn').addEventListener('click', () => {
    showDashboardContent();
});

// Sidebar Navigation
sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
        const content = link.getAttribute('data-content');
        
        switch(content) {
            case 'dashboard':
                showDashboardContent();
                break;
            case 'elections':
                showElectionsScheduleView();
                break;
            case 'candidates':
                showCandidatesSearchView();
                break;
            case 'results':
                showResultsView();
                break;
            case 'your-vote':
                showYourVoteView();
                break;
            case 'security':
                showSecurityView();
                break;
            case 'feedback':
                showFeedbackView();
                break;
        }
    });
});

function showDashboardContent() {
    mainHeader.textContent = 'Dashboard';
    hideAllViews();
    dashboardContent.classList.remove('hidden');
    setSidebarActive('dashboard');
}

async function showElectionsScheduleView() {
    mainHeader.textContent = 'Elections';
    hideAllViews();
    electionsScheduleView.classList.remove('hidden');
    setSidebarActive('elections');
    
    try {
        const elections = await getElections();
        const tbody = document.getElementById('elections-table-body');
        
        tbody.innerHTML = elections.map(election => {
            const status = election.status === 'active' ? 'Open' : 'Closed';
            const statusClass = election.status === 'active' ? 'text-green-600' : 'text-red-600';
            const startDate = new Date(election.start_date).toLocaleDateString();
            const endDate = new Date(election.end_date).toLocaleDateString();
            
            return `
                <tr>
                    <td class="font-medium">${election.name}</td>
                    <td>${startDate}</td>
                    <td>${endDate}</td>
                    <td><span class="${statusClass} font-semibold">${status}</span></td>
                </tr>
            `;
        }).join('');
    } catch (error) {
        console.error('Error:', error);
    }
}

async function showCandidatesSearchView() {
    mainHeader.textContent = 'Candidates';
    hideAllViews();
    candidatesSearchView.classList.remove('hidden');
    setSidebarActive('candidates');
    candidateSearchInput.value = '';
    
    // Populate candidate election selector
    try {
        const elections = await getActiveElections();
        const selector = document.getElementById('candidate-election-selector');
        const selectorBox = document.getElementById('candidate-election-selector-box');
        
        if (elections.length > 0) {
            selector.innerHTML = '<option value="">Choose an election...</option>';
            elections.forEach(election => {
                const option = document.createElement('option');
                option.value = election.id;
                option.textContent = election.name;
                selector.appendChild(option);
            });
            selector.value = currentElection?.id || elections[0].id;
            selectorBox.style.display = 'block';
            
            // Handle candidate election selection change
            selector.removeEventListener('change', handleCandidateElectionChange);
            selector.addEventListener('change', handleCandidateElectionChange);
        } else {
            selectorBox.style.display = 'none';
        }
    } catch (error) {
        console.error('Error loading elections for candidate selector:', error);
    }
}

async function handleCandidateElectionChange(e) {
    if (e.target.value) {
        const selectedId = parseInt(e.target.value);
        const elections = await getActiveElections();
        currentElection = elections.find(el => el.id === selectedId);
        candidateSearchInput.value = '';
    }
}

async function showCandidateDetails(position) {
    try {
        if (!currentElection) {
            showMessage('Please select an election first', true);
            return;
        }
        
        const candidates = await getCandidatesByElection(currentElection.id);
        const positionCandidates = candidates.filter(c => 
            c.position.toLowerCase() === position.toLowerCase() ||
            (position.toLowerCase().includes('p.i.o') && c.position.toLowerCase().includes('p.i.o'))
        );

        if (positionCandidates.length === 0) {
            showMessage(`No candidates found for position: ${position} in ${currentElection.name}`, true);
            return;
        }

        let comparisonHtml = positionCandidates.map(candidate => `
            <div class="candidate-detail-card">
                <p>Name: <span class="font-bold">${candidate.name}</span></p>
                <p>Party: ${candidate.party || 'Independent'}</p>
                <p>Running Position: <span class="font-bold">${candidate.position}</span></p>
                <p>Bio: ${candidate.bio || 'No bio available'}</p>
            </div>
        `).join('');

        document.getElementById('candidate-details-search-input').value = position;
        document.getElementById('candidate-comparison-content').innerHTML = comparisonHtml;
        
        candidatesSearchView.classList.add('hidden');
        candidatesDetailsView.classList.remove('hidden');
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error loading candidate details', true);
    }
}

candidateSearchBtn.addEventListener('click', () => {
    if (!currentElection) {
        showMessage('Please select an election first', true);
        return;
    }
    const position = candidateSearchInput.value.trim();
    if (position) {
        showCandidateDetails(position);
    } else {
        showMessage('Please enter a position to search', true);
    }
});

candidateSearchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        candidateSearchBtn.click();
    }
});

candidateDetailsBackBtn.addEventListener('click', () => {
    showCandidatesSearchView();
});

async function showResultsView() {
    mainHeader.textContent = 'Results';
    hideAllViews();
    resultsView.classList.remove('hidden');
    setSidebarActive('results');
    
    try {
        const elections = await getActiveElections();
        const selector = document.getElementById('results-election-selector');
        const selectorBox = document.getElementById('results-election-selector-box');
        
        if (elections.length > 0) {
            selector.innerHTML = '<option value="">Choose an election...</option>';
            elections.forEach(election => {
                const option = document.createElement('option');
                option.value = election.id;
                option.textContent = election.name;
                selector.appendChild(option);
            });
            selector.value = currentElection?.id || elections[0].id;
            selectorBox.style.display = 'block';
            
            // Handle results election selection change
            selector.removeEventListener('change', handleResultsElectionChange);
            selector.addEventListener('change', handleResultsElectionChange);
            
            // Load results for selected election
            loadResultsForElection(currentElection?.id || elections[0].id);
        } else {
            selectorBox.style.display = 'none';
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

async function handleResultsElectionChange(e) {
    if (e.target.value) {
        const selectedId = parseInt(e.target.value);
        loadResultsForElection(selectedId);
    }
}

async function loadResultsForElection(electionId) {
    try {
        const results = await getOverallResults(electionId);
        const container = document.getElementById('election-results-container');
        
        let html = '';
        for (let position in results) {
            const positionData = results[position];
            const candidates = positionData.candidates;
            const maxPercentage = Math.max(...candidates.map(c => c.percentage));
            
            html += `
                <div class="space-y-4">
                    <h3 class="text-xl font-semibold text-gray-700">${position}</h3>
                    <div class="space-y-3">
                        ${candidates.map(candidate => {
                            const isLeading = candidate.percentage === maxPercentage;
                            const barColor = isLeading ? 'var(--winner-bar-color)' : 'var(--loser-bar-color)';
                            const textColor = isLeading ? 'text-green-600' : 'text-gray-500';
                            
                            return `
                                <div class="candidate-result-item">
                                    <div class="candidate-initial-circle" style="background-color: ${positionColors[position] || '#003399'};">
                                        ${candidate.name.charAt(0)}
                                    </div>
                                    <div class="flex flex-col flex-grow">
                                        <div class="flex justify-between items-end mb-1">
                                            <span class="text-lg font-medium text-gray-800">${candidate.name}</span>
                                            <span class="text-sm font-semibold ${textColor}">${candidate.percentage}%</span>
                                        </div>
                                        <div class="progress-bar-container">
                                            <div class="progress-bar" style="width: ${candidate.percentage}%; background-color: ${barColor};"></div>
                                        </div>
                                        <span class="text-xs text-gray-500 mt-1">Total Votes: ${candidate.votes}</span>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
        container.innerHTML = html;
        
        // Update voter turnout
        let totalVotes = 0;
        for (let position in results) {
            totalVotes += results[position].total_votes || 0;
        }
        const turnout = (totalVotes / 128450 * 100).toFixed(2);
        document.getElementById('voter-turnout').textContent = `${turnout}%`;
        document.getElementById('registered-voters-count').textContent = 'Of 128,450 registered voters';
        document.getElementById('results-last-updated').textContent = `Last Updated ${new Date().toLocaleString()}`;
    } catch (error) {
        console.error('Error loading results:', error);
    }
}

function showYourVoteView() {
    mainHeader.textContent = 'Your Vote';
    hideAllViews();
    yourVoteView.classList.remove('hidden');
    setSidebarActive('your-vote');
    loadVoteHistory();
}

async function loadVoteHistory() {
    const container = document.getElementById('vote-history-container');
    
    try {
        if (!currentElection) {
            container.innerHTML = `<tr><td colspan="4" class="text-center py-4 text-gray-500">No active election available.</td></tr>`;
            return;
        }

        const votes = await getUserVotes(currentElection.id);
        
        if (votes.length === 0) {
            container.innerHTML = `<tr><td colspan="4" class="text-center py-4 text-gray-500">You haven't cast any votes yet.</td></tr>`;
            return;
        }

        const historyHtml = votes.map(vote => {
            return `
                <tr class="text-sm">
                    <td class="font-medium">${vote.position}</td>
                    <td>${vote.candidate.name}</td>
                    <td>${vote.candidate.party || 'Independent'}</td>
                    <td>
                        <span class="text-green-600 font-semibold flex items-center space-x-1">
                            <i class="fas fa-check-circle"></i> 
                            <span>Submitted</span>
                        </span>
                    </td>
                </tr>
            `;
        }).join('');
        
        container.innerHTML = historyHtml;
    } catch (error) {
        console.error('Error loading vote history:', error);
        container.innerHTML = `<tr><td colspan="4" class="text-center py-4 text-red-500">Error loading vote history.</td></tr>`;
    }
}

function renderVoteHistory() {
    loadVoteHistory();
}

function showSecurityView() {
    mainHeader.textContent = 'Security';
    hideAllViews();
    securityView.classList.remove('hidden');
    setSidebarActive('security');
}

function showFeedbackView() {
    mainHeader.textContent = 'Feedback';
    hideAllViews();
    feedbackView.classList.remove('hidden');
    setSidebarActive('feedback');
}

// Change Password Form
changePasswordForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    if (newPassword.length < 8) {
        showMessage('Password must be at least 8 characters', true);
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showMessage('Passwords do not match', true);
        return;
    }
    
    showMessage('Password updated successfully!', false);
    changePasswordForm.reset();
});

// Feedback Form
feedbackForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const message = document.getElementById('feedback-message').value;
    
    if (message.trim().length < 10) {
        showMessage('Feedback must be at least 10 characters', true);
        return;
    }
    
    const feedbackData = { 
        message,
        course: userData.course || null
    };
    
    console.log('Submitting feedback with data:', feedbackData);
    
    try {
        const result = await submitFeedback(feedbackData);
        console.log('Feedback submitted successfully:', result);
        showMessage('Feedback submitted successfully!', false);
        feedbackForm.reset();
    } catch (error) {
        console.error('Error submitting feedback:', error);
        showMessage('Error submitting feedback', true);
    }
});

// Profile View Functions
function showProfileView() {
    mainHeader.textContent = 'My Profile';
    hideAllViews();
    profileView.classList.remove('hidden');
    // Don't set sidebar active since profile is separate
}

// Profile form
const profileForm = document.getElementById('profile-form');
const cancelProfileBtn = document.getElementById('cancel-profile-btn');

profileForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('profile-name').value;
    const course = document.getElementById('profile-course').value;
    
    if (name.trim().length < 2) {
        showMessage('Name must be at least 2 characters', true);
        return;
    }
    
    try {
        // Call API to update profile
        await updateUserProfile({ 
            name: name.trim(),
            course: course.trim() || null
        });
        
        // Update local userData object
        userData.name = name.trim();
        userData.course = course.trim() || '';
        
        showMessage('Profile updated successfully!', false);
        
        // Update sidebar name
        document.getElementById('sidebar-user-name').textContent = name;
    } catch (error) {
        console.error('Error updating profile:', error);
        showMessage('Error updating profile', true);
    }
});

cancelProfileBtn.addEventListener('click', () => {
    mainHeader.textContent = 'Dashboard';
    hideAllViews();
    dashboardContent.classList.remove('hidden');
    setSidebarActive('dashboard');
});

// Profile link click
document.getElementById('sidebar-profile-link').addEventListener('click', () => {
    showProfileView();
});

// Initialize Dashboard
loadDashboardStats();
