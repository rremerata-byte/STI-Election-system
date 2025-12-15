# Testing Checklist ✅

Use this checklist to verify all features are working correctly.

## Prerequisites
- [ ] Server is running: `php artisan serve`
- [ ] Browser opened at `http://127.0.0.1:8000`
- [ ] Database seeded: `php artisan migrate:fresh --seed`

---

## 🔐 Authentication Tests

### Registration
- [ ] Navigate to `/register`
- [ ] Fill form with:
  - Name: Test User
  - Email: test@example.com
  - Password: password
  - Confirm Password: password
- [ ] Click "Register"
- [ ] Should redirect to dashboard

### Login
- [ ] Navigate to `/login`
- [ ] Enter student credentials (user@example.com / password)
- [ ] Should redirect to user dashboard
- [ ] Logout
- [ ] Login with admin (admin@example.com / password)
- [ ] Should redirect to admin dashboard

---

## 👨‍💼 Admin Dashboard Tests

Login as admin (admin@example.com / password)

### Home Panel
- [ ] View dashboard statistics
- [ ] See "Active Elections" count
- [ ] See "Total Candidates" count
- [ ] See "Total Voters" count

### Election Setup Panel
- [ ] Click "Election Setup" in sidebar
- [ ] Create New Election:
  - Name: "Test Election 2025"
  - Start Date: (select future date)
  - End Date: (select date after start)
  - Status: active
  - Description: "Test election"
- [ ] Click "Add Election"
- [ ] Election should appear in list below
- [ ] Click edit/delete buttons (if implemented)

### Candidates Panel
- [ ] Click "Candidates" in sidebar
- [ ] See candidates grouped by position
- [ ] Create New Candidate:
  - Election: (select from dropdown)
  - Name: "Test Candidate"
  - Position: "President"
  - Party: "Test Party"
  - Bio: "Test bio"
- [ ] Click "Add Candidate"
- [ ] Candidate should appear in list

### Results Panel
- [ ] Click "Results" in sidebar
- [ ] View vote counts for each position
- [ ] Check percentages are calculated correctly
- [ ] Verify "LEADING" badge on winner

### Feedback Panel
- [ ] Click "Feedback" in sidebar
- [ ] View all user feedback (if any)
- [ ] Check feedback is displayed in cards/table

---

## 🎓 User Dashboard Tests

Logout from admin, login as user (user@example.com / password)

### Dashboard View
- [ ] See "STI Voting" header
- [ ] View active elections list
- [ ] See colored cards for each position
- [ ] Count should be 8 positions (President to Peace Officer)

### Voting Flow
- [ ] Click "Vote" button on "President" position
- [ ] Voting view should appear
- [ ] See list of candidates for President
- [ ] Select a candidate (radio button)
- [ ] Click "✓ Submit Vote"
- [ ] See confirmation screen
- [ ] Click "Return to Dashboard"
- [ ] Back to elections list

### Vote Again (Update Vote)
- [ ] Click "Vote" button on "President" again
- [ ] Select DIFFERENT candidate
- [ ] Submit vote
- [ ] Should update previous vote (no error)

### Vote Multiple Positions
- [ ] Vote for "Vice President"
- [ ] Vote for "Secretary"
- [ ] Vote for "Treasurer"
- [ ] All should work without issues

### Live Results
- [ ] Click "📈 Live Results" in sidebar
- [ ] See results for all positions
- [ ] Verify your votes are counted
- [ ] Check percentages add up correctly
- [ ] See "LEADING" badge on winners

### Feedback Submission
- [ ] Click "💬 Feedback" in sidebar
- [ ] Enter feedback message (at least 10 characters)
- [ ] Click "Send Feedback"
- [ ] Should see success message
- [ ] Message should clear

---

## 🔌 API Tests (Developer)

Open browser DevTools → Console

### Test Elections API
```javascript
getElections().then(console.log)
// Should return array of elections

getActiveElections().then(console.log)
// Should return only active elections
```

### Test Candidates API
```javascript
getCandidates().then(console.log)
// Should return all candidates

getCandidatesByElection(1).then(console.log)
// Should return candidates for election 1
```

### Test Results API
```javascript
getOverallResults(1).then(console.log)
// Should return results with percentages
```

### Test Vote Submission
```javascript
submitVote({
    election_id: 1,
    candidate_id: 1,
    position: "President"
}).then(console.log)
// Should submit vote successfully
```

---

## 🔒 Security Tests

### Role-Based Access
- [ ] Login as student
- [ ] Try to access `/admin/dashboard`
- [ ] Should redirect to `/dashboard` (unauthorized)

### Admin Endpoints
- [ ] Login as student
- [ ] Open DevTools Console
- [ ] Try to create election:
```javascript
createElection({ name: "Test" }).catch(console.error)
```
- [ ] Should fail with 403/unauthorized

### Duplicate Vote Prevention
- [ ] Login as student
- [ ] Vote for President (candidate A)
- [ ] Vote for President again (candidate B)
- [ ] Check database: should only have 1 vote record
- [ ] Vote should be updated to candidate B

---

## 🐛 Error Handling Tests

### Invalid Form Data
- [ ] Admin: Try to create election with:
  - Empty name
  - End date before start date
- [ ] Should show validation errors

### Network Errors
- [ ] Stop server (`Ctrl+C`)
- [ ] Try to vote
- [ ] Should show error message
- [ ] Restart server

### Empty States
- [ ] Create new user (not seeded)
- [ ] Login
- [ ] Should see "No active elections" message

---

## 📊 Data Verification

### Check Database (Tinker)
```bash
php artisan tinker
```

```php
// Count users
User::count()  // Should be 3+ (admin, 2 students)

// Check elections
Election::count()  // Should be 1+

// Check candidates
Candidate::count()  // Should be 16+

// Check votes after testing
Vote::count()  // Should match number of votes cast

// Check user role
User::where('email', 'admin@example.com')->first()->role
// Should be "admin"
```

---

## ✅ Checklist Summary

**Authentication:**
- [ ] Registration works
- [ ] Login works (admin + user)
- [ ] Role-based redirect works
- [ ] Logout works

**Admin Features:**
- [ ] Dashboard stats display
- [ ] Create election works
- [ ] Create candidate works
- [ ] View results works
- [ ] View feedback works

**User Features:**
- [ ] Elections list displays
- [ ] Voting interface works
- [ ] Vote submission succeeds
- [ ] Vote update works
- [ ] Results display correctly
- [ ] Feedback submission works

**Security:**
- [ ] Admin-only routes protected
- [ ] API endpoints protected
- [ ] Duplicate votes prevented
- [ ] CSRF protection working

**API:**
- [ ] All GET endpoints work
- [ ] POST endpoints work
- [ ] Admin-only endpoints restricted

---

## 🎯 Final Verification

If ALL items are checked:
✅ **System is 100% functional**

If any items failed:
- Check `storage/logs/laravel.log`
- Verify database with `php artisan tinker`
- Check browser console for errors
- Ensure all files are saved

---

**Test Date:** ___________  
**Tested By:** ___________  
**Result:** ⭐ Pass / ❌ Fail  

**Notes:**
_______________________________________
_______________________________________
_______________________________________
