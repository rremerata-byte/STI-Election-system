# STI E-Voting System - User Guide

## 🎯 System Overview

This is a **fully functional** e-voting system built with Laravel 12 and Breeze, designed for student council elections. The system features real-time voting, results tracking, and comprehensive admin controls.

## 🚀 Quick Start Guide

### 1. Starting the Server

```bash
cd "c:\Users\USER\Desktop\project pahimo"
php artisan serve
```

The application will be available at `http://127.0.0.1:8000`

### 2. Login Credentials

**Admin Account:**
- Email: `admin@example.com`
- Password: `password`
- Access: Full admin dashboard

**Student Accounts:**
- Email: `user@example.com` OR `student@sti.edu`
- Password: `password`
- Access: Voting portal

## ✨ Features

### For Students
✅ View all active elections  
✅ Cast votes for multiple positions  
✅ View real-time results  
✅ Submit feedback  
✅ Secure authentication

### For Admins
✅ Create and manage elections  
✅ Add and manage candidates  
✅ Monitor real-time voting results  
✅ View dashboard statistics  
✅ Review user feedback

## 📊 Test Data

The database is pre-seeded with:
- **1 Active Election:** "STI Student Council Elections 2025"
- **8 Positions:** President, Vice President, Secretary, Treasurer, Auditor, P.I.O, Business Manager, Peace Officer
- **16 Candidates:** 2-3 candidates per position
- **3 Test Users:** 1 admin + 2 students

## 🎮 How to Use

### Student Workflow
1. Login at `http://127.0.0.1:8000/login`
2. Select a position from the dashboard
3. Choose your candidate
4. Click "Submit Vote"
5. View results on "Live Results" tab
6. Send feedback on "Feedback" tab

### Admin Workflow
1. Login with admin credentials
2. Navigate to "Election Setup" panel
3. Create new elections or edit existing ones
4. Add candidates under "Candidates" panel
5. Monitor results in "Results" panel
6. Review feedback in "Feedback" panel

## 🔧 Database Reset

If you need fresh data:

```bash
php artisan migrate:fresh --seed
```

This will:
- Drop all tables
- Recreate database structure
- Seed test users and elections

## 🌐 API Endpoints (for developers)

All API endpoints are available under `/api` prefix and require authentication:

**Elections:**
- GET `/api/elections` - List all elections
- GET `/api/elections/active` - Active elections only
- POST `/api/elections` - Create (admin only)

**Candidates:**
- GET `/api/candidates/election/{id}` - Get candidates by election
- POST `/api/candidates` - Create (admin only)

**Votes:**
- POST `/api/votes` - Submit vote
- GET `/api/votes/overall/{id}` - Get results

**Feedback:**
- POST `/api/feedback` - Submit feedback
- GET `/api/feedback/all` - View all (admin only)

## 🎨 File Locations

**Frontend:**
- Admin Dashboard: `resources/views/admin/dashboard.blade.php`
- User Dashboard: `resources/views/user/dashboard.blade.php`
- Login Page: `resources/views/auth/login.blade.php`

**JavaScript:**
- API Helper: `public/js/api-helper.js`
- Admin JS: `public/js/admin-dashboard.js`
- User JS: `public/js/user-dashboard.js`

**Styles:**
- Admin CSS: `public/css/admin-style.css`
- User CSS: `public/css/user-style.css`

## 🐛 Common Issues

**"No elections available"**  
→ Run `php artisan db:seed` to populate data

**"CSRF token mismatch"**  
→ Clear cache with `php artisan cache:clear`

**"Unauthorized" errors**  
→ Logout and login again

**Database errors**  
→ Run `php artisan migrate:fresh --seed`

## 📁 Project Structure

```
project pahimo/
├── app/
│   ├── Http/Controllers/Api/       # API controllers
│   ├── Models/                     # Database models
│   └── Middleware/                 # Authorization
├── database/
│   ├── migrations/                 # Database schema
│   └── seeders/                    # Test data
├── routes/web.php                  # Routes & API
├── resources/views/                # Blade templates
└── public/                         # CSS & JS assets
```

## ✅ System Status

**Backend:** ✅ Fully Functional  
**Frontend:** ✅ Fully Functional  
**API:** ✅ All endpoints operational  
**Database:** ✅ Seeded with test data  
**Authentication:** ✅ Working  
**Voting:** ✅ Working  
**Results:** ✅ Real-time display  
**Admin Panel:** ✅ Fully operational

---

**Need Help?** Check `storage/logs/laravel.log` for error details.

**Last Updated:** December 2025  
**Laravel:** 12.42.0  
**Status:** Production Ready ✅
