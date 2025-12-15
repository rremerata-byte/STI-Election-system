// API Helper Functions
const API_BASE = '/api';

async function apiCall(endpoint, options = {}) {
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content,
        },
    };

    const response = await fetch(`${API_BASE}${endpoint}`, {
        ...defaultOptions,
        ...options,
        headers: {
            ...defaultOptions.headers,
            ...options.headers,
        },
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    return response.json();
}

// Elections API
async function getElections() {
    return apiCall('/elections');
}

async function getActiveElections() {
    return apiCall('/elections/active');
}

async function createElection(data) {
    return apiCall('/elections', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

async function updateElection(id, data) {
    return apiCall(`/elections/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

async function deleteElection(id) {
    return apiCall(`/elections/${id}`, {
        method: 'DELETE',
    });
}

// Candidates API
async function getCandidates() {
    return apiCall('/candidates');
}

async function getCandidatesByElection(electionId) {
    return apiCall(`/candidates/election/${electionId}`);
}

async function createCandidate(data) {
    return apiCall('/candidates', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

async function updateCandidate(id, data) {
    return apiCall(`/candidates/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

async function deleteCandidate(id) {
    return apiCall(`/candidates/${id}`, {
        method: 'DELETE',
    });
}

// Votes API
async function submitVote(data) {
    return apiCall('/votes', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

async function getUserVotes(electionId) {
    return apiCall(`/votes/election/${electionId}`);
}

async function getVoteResults(electionId) {
    return apiCall(`/votes/results/${electionId}`);
}

async function getOverallResults(electionId) {
    return apiCall(`/votes/overall/${electionId}`);
}

// Feedback API
async function submitFeedback(data) {
    return apiCall('/feedback', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

async function getUserFeedback() {
    return apiCall('/feedback');
}

async function getAllFeedback() {
    return apiCall('/feedback/all');
}

// User Profile API
async function updateUserProfile(data) {
    return apiCall('/user/profile', {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}
