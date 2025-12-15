const loginScreen = document.getElementById('login-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const form = document.getElementById('login-form');
const googleModal = document.getElementById('google-modal');
const messageBox = document.getElementById('message-box');
const accountList = document.getElementById('account-list');
const sidebarSignoutBtn = document.getElementById('dashboard-signout-btn');
const sidebarLinks = document.querySelectorAll('.sidebar-link');
const userNameDisplay = document.getElementById('sidebar-user-name');
const sidebarProfileLink = document.getElementById('sidebar-profile-link');

// New Google button ID from the HTML (for mock flow)
const googleSignInTrigger = document.getElementById('google-signin-btn-local-trigger');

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
const profileDetailsView = document.getElementById('profile-details-view');
const studentProfileInfo = document.getElementById('student-profile-info');
const otherContent = document.getElementById('other-content-placeholder');

const candidateSearchInput = document.getElementById('candidate-search-input');
const candidateSearchBtn = document.getElementById('candidate-search-btn');
const candidateDetailsBackBtn = document.getElementById('candidate-details-back-btn');
const changePasswordForm = document.getElementById('change-password-form');
const feedbackForm = document.getElementById('feedback-form');

const MIN_PASSWORD_LENGTH = 8;

// State variables
let currentPassword = 'password123'; // Mock password for local login
let currentUser = null; // Stores the name of the logged-in user

// --- DYNAMIC STATE MANAGEMENT (CORE CHANGES) ---
// 1. Tracks the votes submitted by the current user (overwrites old vote if they re-vote)
let userVotes = {}; // Format: { 'President': { candidate: 'Princess Ablan', partylist: 'Mango', status: 'Submitted' }, ... }

// 2. Base results data converted to raw counts for manipulation
const BASE_RESULTS_DATA = [
    { position: "President", totalCast: 8650, candidates: [ { name: "Princess Ablan", rawVotes: 4500, initial: 'P', color: '#FF7F50' }, { name: "Marianne Tropia", rawVotes: 4150, initial: 'M', color: '#5F9EA0' } ] },
    { position: "Vice President", totalCast: 7400, candidates: [ { name: "Cecille Tacorda", rawVotes: 3800, initial: 'C', color: '#32CD32' }, { name: "Ronalyn Bogals", rawVotes: 3600, initial: 'R', color: '#8A2BE2' } ] },
    { position: "Secretary", totalCast: 4400, candidates: [ { name: "Cath Cruz", rawVotes: 2900, initial: 'C', color: '#DC143C' }, { name: "Jerome Lopez", rawVotes: 1500, initial: 'J', color: '#FFD700' } ] },
    { position: "Treasurer", totalCast: 7600, candidates: [ { name: "Joyce Gonzales", rawVotes: 4200, initial: 'J', color: '#00FA9A' }, { name: "Michael Chen", rawVotes: 3400, initial: 'M', color: '#00BFFF' } ] },
    { position: "Auditor", totalCast: 5200, candidates: [ { name: "Andrea Brillantes", rawVotes: 3100, initial: 'A', color: '#FF69B4' }, { name: "Seth Fedelin", rawVotes: 2100, initial: 'S', color: '#BA55D3' } ] },
    { position: "P.I.O.", totalCast: 6300, candidates: [ { name: "John Lloyd Cruz", rawVotes: 2500, initial: 'J', color: '#FF8C00' }, { name: "Bea Alonzo", rawVotes: 2200, initial: 'B', color: '#1E90FF' }, { name: "Zanjoe Marudo", rawVotes: 1600, initial: 'Z', color: '#32CD32' } ] },
    { position: "Business Manager", totalCast: 4800, candidates: [ { name: "Kim Chiu", rawVotes: 2800, initial: 'K', color: '#FF4500' }, { name: "Gerald Anderson", rawVotes: 2000, initial: 'G', color: '#00CED1' } ] },
    { position: "Peace Officer", totalCast: 5900, candidates: [ { name: "Coco Martin", rawVotes: 3000, initial: 'C', color: '#ADFF2F' }, { name: "Angel Locsin", rawVotes: 1900, initial: 'A', color: '#FF1493' }, { name: "Jane de Leon", rawVotes: 1000, initial: 'J', color: '#1E90FF' } ] },
]; 

// Global dynamic results state that gets updated on every vote
let DYNAMIC_RESULTS = JSON.parse(JSON.stringify(BASE_RESULTS_DATA));

// Dashboard Metric Totals
const BASE_TOTAL_VOTERS = 4120; // Mock total registered voters (Unused in the voter turnout calculation in HTML)
const REGISTERED_VOTERS = 128450; // Use the value from the results image
let dashboardTotals = {
    totalVoters: REGISTERED_VOTERS, // Static for this demo, matching the HTML
    activeElections: 4, // Only showing 4 in the dynamic results
    votesCast: BASE_RESULTS_DATA.reduce((sum, res) => sum + res.totalCast, 0),
};


// --- MOCK LOGIN & CANDIDATE DATA (Original structures kept) ---
const mockAccounts = [
    { name: "Cesar Gonzales", email: "cesar@sti.edu", initial: 'C', color: '#DC2626' },
    { name: "Loida Lingcuna", email: "loida@sti.edu", initial: 'L', color: '#F97316' },
    { name: "Angie CAINOY", email: "angie@sti.edu", initial: 'A', color: '#0EA5E9' },
    { name: "Joyce Gonzles", email: "joycegonzales228@gmail.com", initial: 'J', color: '#570630ff' },
];

const STUDENT_PROFILE_DATA = {
    "Angie CAINOY": { fullName: "Angie I. Cainoy", course: "Bachelor Information System", yearLevel: "3rd Year", email: "angie@sti.edu" },
    "Default User": { fullName: "Student Name", course: "BS Computer Science", yearLevel: "4th Year", email: "student@sti.edu" }
};

const CANDIDATE_DATA = {
    "President": { color: 'var(--sti-red)', candidates: [ "Princess Ablan", "Marianne Tropia" ], partylist: { "Princess Ablan": "Mango", "Marianne Tropia": "Apple" } },
    "Vice President": { color: 'var(--sti-purple)', candidates: [ "Cecille Tacorda", "Ronalyn Bogais" ], partylist: { "Cecille Tacorda": "Grapes", "Ronalyn Bogais": "Banana" } },
    "Secretary": { color: 'var(--sti-green)', candidates: [ "Cath Cruz", "Jerome Lopez" ], partylist: { "Cath Cruz": "Apple", "Jerome Lopez": "Mango" } },
    "Treasurer": { color: 'var(--sti-orange)', candidates: [ "Joyce Gonzales", "Michael Chen" ], partylist: { "Joyce Gonzales": "Apple", "Michael Chen": "Banana" } },
    "Auditor": { color: 'var(--sti-teal)', candidates: [ "Andrea Brillantes", "Seth Fedelin" ], partylist: { "Andrea Brillantes": "Apple", "Seth Fedelin": "Mango" } },
    "P.I.O.": { color: 'var(--sti-cyan)', candidates: [ "John Lloyd Cruz", "Bea Alonzo", ], partylist: { "John Lloyd Cruz": "Apple", "Bea Alonzo":"Mango" } },
    "Business Manager": { color: 'var(--sti-pink)', candidates: [ "Kim Chiu", "Gerald Anderson" ], partylist: { "Kim Chiu": "Apple", "Gerald Anderson": "Mango" } },
    "Peace Officer": { color: 'var(--sti-lime)', candidates: [ "Coco Martin", "Angel Locsin", ], partylist: { "Coco Martin": "Grapes", "Angel Locsin":"Mango" } }
};

const CANDIDATE_DETAILS_DATA = {
    "President": [ { name: "Princess Ablan", age: 23, course: "BSIT - 4A", partylist: "Apple" }, { name: "Marianne Tropia", age: 22, course: "BSHM - 4A", partylist: "Mango" } ],
    "Vice President": [ { name: "Cecille Tacorda", age: 21, course: "BSCS - 3B", partylist: "Apple" }, { name: "Ronalyn Bogals", age: 24, course: "BSA - 5A", partylist: "Banana" } ],
    "Secretary": [ { name: "Cath Cruz", age: 20, course: "BSBA - 3A", partylist: "Apple" }, { name: "Jerome Lopez", age: 21, course: "BSEd - 4B", partylist: "Mango" } ],
    "Treasurer": [ { name: "Joyce Gonzales", age: 22, course: "BS Accountancy - 4A", partylist: "Apple" }, { name: "Michael Chen", age: 23, course: "BSIT - 4B", partylist: "Mango" } ],
    "Auditor":[ { name: "Andrea Brillantes", age: 19, course: "BSBA - 2A", partylist: "Apple" }, { name: "Seth Fedelin", age: 20, course: "BSIT - 2B", partylist: "Mango" } ],
    "P.I.O.": [ { name: "John LLoyd Cruz", age: 25, course: " BS Marketing - 5A", partylist: "Apple" }, { name: " Bea Alonzo", age: 24, course: "BS Psyschology - 5B", partylist: "Mango"} ],
    "Business Manager": [ { name: "Kim Chiu", age: 23, course: "BSBA - 4A", partylist: "Apple" }, { name: "Gerald Anderson", age: 24, course: "BSIT - 4B", partylist: "Mango" } ],
    "Peace Officer": [ { name: "Coco Martin", age: 27, course: "BS Criminology - 5A", partylist: "Apple" }, { name: "Angel Locsin", age: 26, course: "BS Psychology - 5B", partylist: "Mango" } ],

};


// --- CORE FUNCTIONALITY ---

/**
 * Updates the dynamic election results and dashboard totals with a new vote.
 * @param {string} position The election position (e.g., "President").
 * @param {string} newCandidateName The candidate name or "Abstain".
 */
function updateElectionResults(position, newCandidateName) {
    // 1. Find the current election data
    const election = DYNAMIC_RESULTS.find(e => e.position === position);
    if (!election) return;

    const oldVote = userVotes[position] ? userVotes[position].candidate : null;

    // A. Revert old vote if it exists (allows re-voting)
    if (oldVote && oldVote !== newCandidateName) {
        // Only decrement candidate's rawVotes if the old vote wasn't 'Abstain'
        if (oldVote !== 'Abstain') {
            const oldCandidate = election.candidates.find(c => c.name === oldVote);
            if (oldCandidate) {
                oldCandidate.rawVotes = Math.max(0, oldCandidate.rawVotes - 1);
            }
        }
        
        // Decrement totalCast only if the previous vote was valid (not null)
        // Note: For simplicity, we are tracking total votes cast per position, not unique voters.
        // We revert the totalCast, and then add for the new vote.
        election.totalCast = Math.max(0, election.totalCast - 1);
        dashboardTotals.votesCast = Math.max(0, dashboardTotals.votesCast - 1);
    }
    
    // B. Record the new vote only if it's different or if there was no previous vote
    if (oldVote !== newCandidateName) {
        // Only increment candidate's rawVotes if the new vote isn't 'Abstain'
        if (newCandidateName !== 'Abstain') {
            const newCandidate = election.candidates.find(c => c.name === newCandidateName);
            if (newCandidate) {
                newCandidate.rawVotes += 1;
            }
        }
        
        // Increment totalCast and global votesCast
        election.totalCast += 1;
        dashboardTotals.votesCast += 1;
    }

    // 3. Update the userVotes history
    const partylist = (newCandidateName !== 'Abstain' && CANDIDATE_DATA[position] && CANDIDATE_DATA[position].partylist) 
        ? CANDIDATE_DATA[position].partylist[newCandidateName] || 'Independent'
        : 'N/A';
    
    userVotes[position] = {
        candidate: newCandidateName,
        partylist: partylist,
        status: "Submitted"
    };
    
    // 4. Update the Dashboard counters in the DOM
    const votesCastElement = document.querySelector('.lg\\:col-span-4 > div:nth-child(3) .text-4xl');
    if(votesCastElement) {
        votesCastElement.textContent = dashboardTotals.votesCast.toLocaleString();
    }
}

/**
 * Calculates percentages and formats the dynamic results data for display.
 */
function getUpdatedResultsData() {
    return DYNAMIC_RESULTS.map(election => {
        let total = election.totalCast;
        
        // Sort candidates by rawVotes descending
        const sortedCandidates = [...election.candidates].sort((a, b) => b.rawVotes - a.rawVotes);
        
        const candidatesWithPercentage = sortedCandidates.map(candidate => ({
            name: candidate.name,
            totalVotes: candidate.rawVotes.toLocaleString(),
            percentage: total > 0 ? Math.round((candidate.rawVotes / total) * 100) : 0,
            initial: candidate.initial,
            color: candidate.color,
        }));

        return {
            position: election.position,
            candidates: candidatesWithPercentage
        };
    });
}


// --- Utility Functions (Rest of the original script) ---

function setupAccountListeners() {
    document.querySelectorAll('.account-item').forEach(item => {
        item.addEventListener('click', function() {
            const userName = this.getAttribute('data-name');
            showDashboard(userName);
        });
    });
}

function renderAccountList() {
    accountList.innerHTML = mockAccounts.map(account => `
        <div class="account-item flex items-center space-x-3 p-3 rounded-lg cursor-pointer hover:bg-gray-100 transition duration-150 border-b border-gray-100 last:border-b-0" data-email="${account.email}" data-name="${account.name}">
            <div class="initial-circle" style="background-color: ${account.color};">
                ${account.initial}
            </div>
            <div>
                <p class="font-semibold text-gray-700">${account.name}</p>
                <p class="text-sm text-gray-500">${account.email}</p>
            </div>
        </div>
    `).join('');
    setupAccountListeners();
}

function showMessage(text, isError = false) {
    messageBox.textContent = text;
    messageBox.className = `p-3 rounded-lg text-white text-sm text-center ${isError ? 'bg-red-600' : 'bg-green-600'}`;
    messageBox.classList.remove('hidden');
    setTimeout(() => {
        messageBox.classList.add('hidden');
    }, 5000);
}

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
    profileDetailsView.classList.add('hidden');
    otherContent.classList.add('hidden');
}

function setSidebarActive(contentId) {
    sidebarLinks.forEach(l => l.classList.remove('active'));
    const activeLink = document.querySelector(`[data-content="${contentId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

function createResultItem(candidate, electionData, isLeading) {
    // Determine the color based on if the candidate is leading or tied for the lead
    const maxPercentage = Math.max(...electionData.candidates.map(c => c.percentage));
    const isTie = electionData.candidates.filter(c => c.percentage === maxPercentage).length > 1;
    const barColor = (isLeading && !isTie) ? 'var(--winner-bar-color)' : (isLeading && isTie) ? '#FFC300' : 'var(--loser-bar-color)';
    const textColor = (isLeading && !isTie) ? 'text-green-600' : (isLeading && isTie) ? 'text-yellow-600' : 'text-gray-500';
    const initialBgColor = candidate.color;

    return `
        <div class="candidate-result-item">
            <div class="candidate-initial-circle" style="background-color: ${initialBgColor};">
                ${candidate.initial}
            </div>
            <div class="flex flex-col flex-grow">
                <div class="flex justify-between items-end mb-1">
                    <span class="text-lg font-medium text-gray-800">${candidate.name}</span>
                    <span class="text-sm font-semibold ${textColor}">${candidate.percentage}%</span>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-bar" style="width: ${candidate.percentage}%; background-color: ${barColor};"></div>
                </div>
                <span class="text-xs text-gray-500 mt-1">Total Votes: ${candidate.totalVotes}</span>
            </div>
        </div>
    `;
}

function createResultsCard(electionData) {
    const maxPercentage = Math.max(...electionData.candidates.map(c => c.percentage));
    let candidatesHtml = electionData.candidates.map(candidate => {
        const isLeading = candidate.percentage === maxPercentage;
        return createResultItem(candidate, electionData, isLeading);
    }).join('');

    return `
        <div class="space-y-4">
            <h3 class="text-xl font-semibold text-gray-700">${electionData.position}</h3>
            <div class="space-y-3">
                ${candidatesHtml}
            </div>
        </div>
    `;
}

// MODIFIED: Renders history based on dynamic 'userVotes' object
function renderVoteHistory() {
    const historyHtml = Object.keys(userVotes).map(position => {
        const vote = userVotes[position];
        const candidateName = vote.candidate === 'Abstain' ? 'Abstain' : vote.candidate;
        const partylistName = vote.candidate === 'Abstain' ? 'N/A' : vote.partylist;
        
        return `
            <tr class="text-sm">
                <td class="font-medium">${position}</td>
                <td>${candidateName}</td>
                <td>${partylistName}</td>
                <td>
                    <span class="text-green-600 font-semibold flex items-center space-x-1">
                        <i class="fas fa-check-circle"></i> 
                        <span>${vote.status}</span>
                    </span>
                </td>
            </tr>
        `;
    }).join('');
    
    const container = document.getElementById('vote-history-container');
    if (historyHtml) {
        container.innerHTML = historyHtml;
    } else {
        container.innerHTML = `<tr><td colspan="4" class="text-center py-4 text-gray-500">You haven't cast any votes yet.</td></tr>`;
    }
}


// --- View Switching Functions ---

function showDashboard(userName) {
    currentUser = userName;
    userNameDisplay.textContent = userName.split(' ')[0] || 'User';
    loginScreen.classList.add('hidden');
    googleModal.classList.add('hidden');
    dashboardScreen.classList.remove('hidden');
    showDashboardContent();
    showMessage(`Welcome to the Election Portal, ${userName.split(' ')[0]}!`, false);
}

// MODIFIED: Updates dashboard totals on view load
function showDashboardContent() {
    mainHeader.textContent = 'Dashboard';
    hideAllViews();
    dashboardContent.classList.remove('hidden');
    setSidebarActive('dashboard');
    
    // Update dashboard counters immediately
    document.querySelector('.lg\\:col-span-4 > div:nth-child(3) .text-4xl').textContent = dashboardTotals.votesCast.toLocaleString();
}

function showElectionsScheduleView() {
    mainHeader.textContent = 'Elections';
    hideAllViews();
    electionsScheduleView.classList.remove('hidden');
    setSidebarActive('elections');
}

function showCandidatesSearchView() {
    mainHeader.textContent = 'Candidates';
    hideAllViews();
    candidatesSearchView.classList.remove('hidden');
    candidateSearchInput.value = '';
    document.getElementById('search-instructions').textContent = 'Enter an election position (e.g., "President" or "Treasurer") to view candidate details.';
    setSidebarActive('candidates');
}

function showCandidateDetails(position) {
    let positionKey = position.trim();
    if (positionKey.toLowerCase() === 'p.i.o' || positionKey.toLowerCase() === 'pio') {
        positionKey = 'P.I.O.';
    } else {
        positionKey = position.trim().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }

    const candidates = CANDIDATE_DETAILS_DATA[positionKey];

    if (!candidates || candidates.length === 0) {
        showMessage(`No candidate details found for position: ${positionKey}. Try "President" or "Treasurer".`, true);
        return;
    }

    let comparisonHtml = candidates.map(candidate => `
        <div class="candidate-detail-card">
            <p>Name: <span class="font-bold">${candidate.name}</span></p>
            <p>Age: ${candidate.age}</p>
            <p>Year/Course: ${candidate.course}</p>
            <p>Running Position: <span class="font-bold">${positionKey}</span></p>
            <p>Partylist: ${candidate.partylist}</p>
        </div>
    `).join('');
    
    if (candidates.length > 1) {
        comparisonHtml = comparisonHtml.replace(/<\/div><div/, `</div><div class="vertical-divider"></div><div`);
    }
    
    document.getElementById('candidate-details-search-input').value = positionKey;
    document.getElementById('candidate-comparison-content').innerHTML = comparisonHtml;
    mainHeader.textContent = 'Candidates';
    hideAllViews();
    candidatesDetailsView.classList.remove('hidden');
    setSidebarActive('candidates');
    showMessage(`Showing candidates for: ${positionKey}`, false);
}

// MODIFIED: Uses dynamic 'DYNAMIC_RESULTS' data and updates the Voter Turnout
function showResultsView() {
    mainHeader.textContent = 'Results';
    hideAllViews();
    
    const resultsData = getUpdatedResultsData();

    // Calculate Voter Turnout (using the total number of votes cast across all tracked positions as a proxy)
    // NOTE: This is a simplification; a real system tracks unique voters vs total registered voters.
    const totalVotesCast = dashboardTotals.votesCast;
    const voterTurnoutPercentage = ((totalVotesCast / REGISTERED_VOTERS) * 100).toFixed(2);
    
    // Update the Voter Turnout display in the results-view
    const turnoutElement = resultsView.querySelector('.text-lg.font-semibold');
    const turnoutOfElement = resultsView.querySelector('.text-xs.text-gray-500');
    
    if (turnoutElement) {
        turnoutElement.textContent = `${voterTurnoutPercentage}%`;
    }
    if (turnoutOfElement) {
        turnoutOfElement.textContent = `Of ${REGISTERED_VOTERS.toLocaleString()} registered voters`;
    }

    const resultsHtml = resultsData.map((election, index) => {
        const card = createResultsCard(election);
        return index < resultsData.length - 1 ? card + '<hr class="my-6 border-gray-200">' : card;
    }).join('');

    document.getElementById('election-results-container').innerHTML = resultsHtml;

    resultsView.classList.remove('hidden');
    setSidebarActive('results');
}

// MODIFIED: Renders dynamic history
function showYourVoteView() {
    mainHeader.textContent = 'Your Vote';
    hideAllViews();
    renderVoteHistory();
    yourVoteView.classList.remove('hidden');
    setSidebarActive('your-vote');
}

function showSecurityView() {
    mainHeader.textContent = 'Security';
    hideAllViews();
    changePasswordForm.reset();
    securityView.classList.remove('hidden');
    setSidebarActive('security');
}

function showFeedbackView() {
    mainHeader.textContent = 'Feedback';
    hideAllViews();
    feedbackForm.reset();
    feedbackView.classList.remove('hidden');
    setSidebarActive('feedback');
}

function showProfileDetailsView() {
    mainHeader.textContent = 'Profile';
    hideAllViews();
    const profile = STUDENT_PROFILE_DATA[currentUser] || STUDENT_PROFILE_DATA['Default User'];
    studentProfileInfo.innerHTML = `
        <p><strong>Full Name:</strong> ${profile.fullName}</p>
        <p><strong>Course:</strong> ${profile.course}</p>
        <p><strong>Year Level:</strong> ${profile.yearLevel}</p>
        <p><strong>Email:</strong> ${profile.email}</p>
    `;
    profileDetailsView.classList.remove('hidden');
    setSidebarActive(null);
    showMessage(`Viewing profile details for ${profile.fullName}.`, false);
}

function renderCandidates(candidates) {
    let html = candidates.map(candidate => `
        <label class="candidate-label flex items-center space-x-6 cursor-pointer">
            <input type="radio" name="candidate" value="${candidate}" class="candidate-radio">
            <span class="custom-radio-visible"></span>
            <span class="text-3xl font-medium">${candidate}</span>
        </label>
    `).join('');

    html += `
        <label class="candidate-label flex items-center space-x-6 cursor-pointer opacity-80">
            <input type="radio" name="candidate" value="Abstain" class="candidate-radio">
            <span class="custom-radio-visible"></span>
            <span class="text-3xl font-medium">Abstain (No Vote)</span>
        </label>
    `;

    document.getElementById('candidates-list').innerHTML = html;
}

function showVotingView(position) {
    const electionData = CANDIDATE_DATA[position];
    if (!electionData) {
        showMessage(`Error: No candidate data found for ${position}.`, true);
        return;
    }

    mainHeader.textContent = 'Vote';
    document.getElementById('vote-position-title').textContent = position;
    document.getElementById('voting-card').style.backgroundColor = electionData.color;
    renderCandidates(electionData.candidates);

    // Highlight pre-selected radio button if the user has already voted
    const previousVote = userVotes[position];
    if (previousVote) {
        const radio = document.querySelector(`input[name="candidate"][value="${previousVote.candidate}"]`);
        if (radio) {
            radio.checked = true;
        }
    }

    hideAllViews();
    document.getElementById('voting-view').classList.remove('hidden');
    setSidebarActive('elections');
    showMessage(`Voting for: ${position} started.`, false);
}

function showConfirmationView() {
    mainHeader.textContent = 'Confirmation';
    hideAllViews();
    document.getElementById('confirmation-view').classList.remove('hidden');
}

function showLogin() {
    dashboardScreen.classList.add('hidden');
    loginScreen.classList.remove('hidden');
    document.getElementById('login-form').reset();
    showMessage('You have successfully signed out.', false);
}

// --- Event Listeners ---

// Sidebar Navigation
sidebarLinks.forEach(link => {
    link.addEventListener('click', function() {
        const contentId = this.getAttribute('data-content');
        if (contentId === 'dashboard') { showDashboardContent(); } 
        else if (contentId === 'elections') { showElectionsScheduleView(); } 
        else if (contentId === 'candidates') { showCandidatesSearchView(); } 
        else if (contentId === 'results') { showResultsView(); } 
        else if (contentId === 'your-vote') { showYourVoteView(); } 
        else if (contentId === 'security') { showSecurityView(); } 
        else if (contentId === 'feedback') { showFeedbackView(); } 
        else { 
            mainHeader.textContent = this.querySelector('span').textContent;
            hideAllViews();
            otherContent.classList.remove('hidden');
            setSidebarActive(contentId);
            showMessage(`You navigated to the ${this.querySelector('span').textContent} section.`, false);
        }
    });
});

// Profile link action
sidebarProfileLink.addEventListener('click', showProfileDetailsView);

// Candidate Search
function handleCandidateSearch() {
    const position = candidateSearchInput.value;
    if (position.trim() === '') {
        showMessage('Please enter an election position to search (e.g., President).', true);
        return;
    }
    showCandidateDetails(position);
}

document.getElementById('candidate-search-btn').addEventListener('click', handleCandidateSearch);
document.getElementById('candidate-search-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        handleCandidateSearch();
    }
});

document.getElementById('candidate-details-back-btn').addEventListener('click', showCandidatesSearchView);

// Event listener that handles exiting the confirmation screen:
document.getElementById('return-dashboard-btn').addEventListener('click', showDashboardContent);

// Voting button listener (from dashboard cards)
document.getElementById('dashboard-content').addEventListener('click', function(e) {
    const voteBtn = e.target.closest('.vote-btn');
    if (voteBtn) {
        const position = voteBtn.getAttribute('data-position');
        showVotingView(position);
    }
});

// MODIFIED: Submit Vote Handler - Records vote and updates results
document.getElementById('submit-vote-btn').addEventListener('click', function() {
    const form = document.getElementById('candidate-form');
    const selectedCandidate = form.querySelector('input[name="candidate"]:checked');
    const position = document.getElementById('vote-position-title').textContent;

    if (selectedCandidate) {
        const candidateName = selectedCandidate.value;
        
        // 1. Update the dynamic results and user's vote history
        updateElectionResults(position, candidateName);

        // 2. Show confirmation
        showConfirmationView();
        showMessage(`Vote recorded for ${candidateName} in the ${position} election.`, false);

    } else {
        showMessage(`Please select a candidate or Abstain before submitting your vote for ${position}.`, true);
    }
});

// Change Password Handler
changePasswordForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const currentPass = document.getElementById('current-password').value;
    const newPass = document.getElementById('new-password').value;
    const confirmPass = document.getElementById('confirm-password').value;

    if (currentPass !== currentPassword) { showMessage('Error: The Current Password entered is incorrect.', true); return; }
    if (newPass.length < MIN_PASSWORD_LENGTH) { showMessage(`Error: New Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`, true); return; }
    if (newPass !== confirmPass) { showMessage('Error: New Password and Confirm Password fields do not match.', true); return; }
    
    currentPassword = newPass;
    showMessage('Password updated successfully! You may need to log in again next time.', false);
    changePasswordForm.reset();
});

// Feedback Form Handler
feedbackForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const message = document.getElementById('feedback-message').value;
    if (message.trim().length < 10) { showMessage('Please enter a message of at least 10 characters before sending.', true); return; }
    
    showMessage('Thank you for your feedback! Your message has been sent.', false);
    feedbackForm.reset();
});

// Local Login Handler
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (email === 'student@sti.edu' && password === currentPassword) {
        showDashboard('Angie CAINOY');
    } else {
        const mockLoginPass = 'password123';
        const message = `Login Failed: Invalid Email or Password. (Hint: student@sti.edu / ${currentPassword === mockLoginPass ? mockLoginPass : 'your new password'})`;
        showMessage(message, true);
    }
});

// Google Sign-In button (Mock flow using modal)
if (googleSignInTrigger) {
    googleSignInTrigger.addEventListener('click', function() {
        renderAccountList();
        document.getElementById('google-modal').classList.remove('hidden');
    });
}

document.getElementById('google-modal').addEventListener('click', function(e) {
    if (e.target === document.getElementById('google-modal')) {
        document.getElementById('google-modal').classList.add('hidden');
    }
});

document.getElementById('use-another-account').addEventListener('click', function() {
    showMessage('Simulating redirect to Google account entry page...', false);
    document.getElementById('google-modal').classList.add('hidden');
});

// Logout Handler
document.getElementById('dashboard-signout-btn').addEventListener('click', showLogin);


// Initial App Load
window.onload = function() {
    if (!currentUser) {
        showLogin();
    }
};