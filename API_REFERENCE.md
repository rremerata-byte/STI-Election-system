# JavaScript API Functions Reference

## Overview

This document lists all available JavaScript functions for interacting with the e-voting system API.

---

## API Helper Functions (`api-helper.js`)

### Core API Call
```javascript
apiCall(endpoint, options = {})
```
Base function for making API calls with CSRF token.

### Election Functions

```javascript
// Get all elections with candidates and votes
getElections()

// Get only active elections
getActiveElections()

// Create a new election (admin only)
createElection(data)
// data: { name, start_date, end_date, status, description }

// Update an election (admin only)
updateElection(id, data)

// Delete an election (admin only)
deleteElection(id)
```

### Candidate Functions

```javascript
// Get all candidates
getCandidates()

// Get candidates for specific election
getCandidatesByElection(electionId)

// Create a new candidate (admin only)
createCandidate(data)
// data: { election_id, name, position, party, bio, image }

// Update a candidate (admin only)
updateCandidate(id, data)

// Delete a candidate (admin only)
deleteCandidate(id)
```

### Vote Functions

```javascript
// Submit a vote (or update existing vote for position)
submitVote(data)
// data: { election_id, candidate_id, position }

// Get user's votes in an election
getUserVotes(electionId)

// Get vote results by position
getVoteResults(electionId)

// Get overall results with percentages
getOverallResults(electionId)
// Returns: { position: { total_votes, candidates: [...] } }
```

### Feedback Functions

```javascript
// Submit feedback
submitFeedback(data)
// data: { message, year, course }

// Get user's own feedback
getUserFeedback()

// Get all feedback (admin only)
getAllFeedback()
```

---

## Admin Dashboard Functions (`admin-dashboard.js`)

### Data Loading

```javascript
// Load main dashboard statistics
loadDashboardStats()
// Fetches elections, candidates, votes for display

// Load and display elections list
loadElections()
// Shows all elections with edit/delete buttons

// Load and display candidates grouped by position
loadCandidates()
// Groups candidates by their position

// Load and display election results
loadResults()
// Shows vote counts, percentages, winner badges

// Load voters information (placeholder)
loadVoters()

// Load and display feedback
loadFeedback()
// Shows feedback in card and table format
```

### Form Handling

```javascript
// Election form submission
// Triggered by #electionForm submit event
// Creates new election via createElection()

// Candidate form submission
// Triggered by #candidateForm submit event
// Creates new candidate via createCandidate()
```

### Event Listeners

```javascript
// Auto-loads on DOMContentLoaded:
// 1. Calls loadDashboardStats()
// 2. Attaches form submission handlers
```

---

## User Dashboard Functions (`user-dashboard.js`)

### Election Display

```javascript
// Load active elections for voting
loadElectionsForUser()
// Displays all positions from active elections
// Each position gets a colored card with vote button
```

### Voting Interface

```javascript
// Start voting for a position
startVoting(electionId, position)
// Parameters:
//   - electionId: ID of the election
//   - position: Position name (e.g., "President")
// Shows voting view with candidates for that position

// Submit selected vote
submitVote()
// Gets selected radio button
// Calls submitVote() API function
// Shows confirmation view on success
```

### Results Display

```javascript
// Load and display election results
loadResults()
// Fetches results for all active elections
// Shows vote counts, percentages, leading candidates
```

### Feedback

```javascript
// Submit feedback form
submitFeedbackForm()
// Gets feedback message
// Calls submitFeedback() API function
// Shows success message
```

### Navigation

```javascript
// Sidebar link navigation
// Auto-attached to .sidebar-link elements
// Switches between:
//   - dashboard (election list)
//   - results (live results)
//   - feedback (feedback form)
```

### UI State Management

```javascript
// Return to dashboard from confirmation
returnToDashboard()
// Hides confirmation view
// Shows dashboard content
```

---

## Usage Examples

### Example 1: Create an Election (Admin)

```javascript
// HTML form data
const formData = {
    name: "Student Council Elections 2025",
    start_date: "2025-01-01 08:00:00",
    end_date: "2025-01-02 18:00:00",
    status: "active",
    description: "Annual student council elections"
};

// Create election
createElection(formData)
    .then(response => {
        console.log("Election created:", response);
        loadElections(); // Refresh list
    })
    .catch(error => {
        console.error("Error:", error);
    });
```

### Example 2: Submit a Vote (User)

```javascript
// Vote data
const voteData = {
    election_id: 1,
    candidate_id: 5,
    position: "President"
};

// Submit vote
submitVote(voteData)
    .then(response => {
        console.log("Vote submitted:", response);
        // Show confirmation
    })
    .catch(error => {
        console.error("Error:", error);
        alert("Failed to submit vote");
    });
```

### Example 3: Display Results (User)

```javascript
// Get results for election ID 1
getOverallResults(1)
    .then(results => {
        // results = {
        //   "President": {
        //     total_votes: 150,
        //     candidates: [
        //       { id: 1, name: "John Doe", votes: 80, percentage: 53.33 },
        //       { id: 2, name: "Jane Smith", votes: 70, percentage: 46.67 }
        //     ]
        //   },
        //   "Vice President": { ... }
        // }
        
        for (let position in results) {
            const data = results[position];
            console.log(`${position}: ${data.total_votes} total votes`);
            data.candidates.forEach(c => {
                console.log(`  ${c.name}: ${c.votes} (${c.percentage}%)`);
            });
        }
    });
```

### Example 4: Add a Candidate (Admin)

```javascript
const candidateData = {
    election_id: 1,
    name: "Alice Johnson",
    position: "Secretary",
    party: "Progressive Party",
    bio: "Experienced student leader...",
    image: "" // optional
};

createCandidate(candidateData)
    .then(response => {
        console.log("Candidate added:", response);
        loadCandidates(); // Refresh display
    });
```

### Example 5: Check Vote Status

```javascript
// Get user's votes in election 1
getUserVotes(1)
    .then(votes => {
        // votes = [
        //   { position: "President", candidate_id: 5, voted_at: "..." },
        //   { position: "Secretary", candidate_id: 12, voted_at: "..." }
        // ]
        
        console.log("You have voted for:");
        votes.forEach(vote => {
            console.log(`  ${vote.position}`);
        });
    });
```

---

## Response Formats

### Election Object
```json
{
    "id": 1,
    "name": "STI Student Council Elections 2025",
    "start_date": "2025-01-01 08:00:00",
    "end_date": "2025-01-02 18:00:00",
    "status": "active",
    "description": "...",
    "candidates": [...],
    "votes": [...]
}
```

### Candidate Object
```json
{
    "id": 1,
    "election_id": 1,
    "name": "John Doe",
    "position": "President",
    "party": "Progressive Party",
    "bio": "...",
    "image": null,
    "votes_count": 45
}
```

### Vote Object
```json
{
    "id": 1,
    "user_id": 2,
    "election_id": 1,
    "candidate_id": 5,
    "position": "President",
    "voted_at": "2025-01-01 10:30:00"
}
```

### Results Object
```json
{
    "President": {
        "total_votes": 150,
        "candidates": [
            {
                "id": 1,
                "name": "John Doe",
                "party": "Progressive",
                "votes": 80,
                "percentage": 53.33
            }
        ]
    }
}
```

---

## Error Handling

All API functions return promises. Handle errors with `.catch()`:

```javascript
getElections()
    .then(data => {
        // Success
    })
    .catch(error => {
        console.error("API Error:", error);
        alert("Failed to load elections");
    });
```

Or use async/await with try/catch:

```javascript
async function loadData() {
    try {
        const elections = await getElections();
        console.log(elections);
    } catch (error) {
        console.error("Error:", error);
    }
}
```

---

## CSRF Token

All functions automatically include the CSRF token from:
```html
<meta name="csrf-token" content="{{ csrf_token() }}">
```

Ensure this meta tag is present in your layout file.

---

## Authorization

**Public (Authenticated Users):**
- getElections, getActiveElections
- getCandidates, getCandidatesByElection
- submitVote, getUserVotes, getVoteResults, getOverallResults
- submitFeedback, getUserFeedback

**Admin Only:**
- createElection, updateElection, deleteElection
- createCandidate, updateCandidate, deleteCandidate
- getAllFeedback

---

**Last Updated:** December 2025  
**Version:** 1.0.0
