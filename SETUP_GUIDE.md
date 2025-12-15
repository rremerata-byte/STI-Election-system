# E-Voting System - Laravel with Breeze

## Setup Instructions

Your Laravel project with integrated HTML design has been successfully created! Here's what's been set up:

### What's Installed:
✅ Laravel 12 Framework
✅ Laravel Breeze Authentication
✅ Custom Admin Dashboard Design
✅ Custom User Dashboard Design  
✅ Responsive CSS & JavaScript Assets
✅ Database Migrations (with role-based system)

---

## Getting Started

### 1. Start the Development Server

The server is already running at `http://127.0.0.1:8000`

If you need to start it again, use:
```bash
php artisan serve
```

### 2. Test Users

Use these credentials to login:

#### **Admin Account**
- **Email:** admin@example.com
- **Password:** password

#### **Student Account**
- **Email:** user@example.com  
- **Password:** password

#### **Named Student Account**
- **Email:** student@sti.edu
- **Password:** password

### 3. Access Points

- **Login Page:** http://127.0.0.1:8000/login
- **Register Page:** http://127.0.0.1:8000/register
- **Admin Dashboard:** http://127.0.0.1:8000/admin/dashboard (after login as admin)
- **User Dashboard:** http://127.0.0.1:8000/dashboard (after login as user)

---

## Project Structure

```
project pahimo/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── AdminController.php      # Admin dashboard logic
│   │   │   └── UserDashboardController.php # User dashboard logic
│   │   └── Middleware/
│   │       └── AdminMiddleware.php      # Admin authorization
│   └── Models/
│       └── User.php                    # User model with role system
├── resources/
│   ├── views/
│   │   ├── auth/
│   │   │   ├── login.blade.php         # Styled login page
│   │   │   └── register.blade.php      # Styled registration page
│   │   ├── layouts/
│   │   │   ├── admin.blade.php         # Admin layout
│   │   │   └── user.blade.php          # User layout
│   │   ├── admin/
│   │   │   └── dashboard.blade.php     # Admin dashboard page
│   │   └── user/
│   │       └── dashboard.blade.php     # User dashboard page
├── public/
│   ├── css/
│   │   ├── admin-style.css             # Admin styling
│   │   └── user-style.css              # User styling
│   └── js/
│       ├── admin-script.js             # Admin functionality
│       ├── admin-login.js              # Admin login logic
│       └── user-script.js              # User dashboard functionality
├── database/
│   └── migrations/
│       └── *_add_role_to_users_table.php # Role-based access migration
└── routes/
    └── web.php                          # Application routes

```

---

## Key Features

### Admin Panel
- Admin Dashboard with statistics
- Election Setup & Management
- Candidate Management
- View Results
- View Voters
- View Feedback
- Responsive sidebar navigation
- Admin-only access control

### User Dashboard
- Student Portal with voting interface
- Active Elections display
- Voting system for each position
- Results viewing
- Candidate browsing
- User profile management
- Feedback submission
- Vote history

### Authentication
- Login with email and password
- Registration for new users
- Remember me functionality
- Responsive design
- Email verification ready

---

## Database Information

### Role-Based System
Users have one of two roles:
- **admin** - Access to admin dashboard with full management capabilities
- **user** - Access to student voting portal

The role is automatically set during user creation and checked on login.

### Database
- **Type:** SQLite
- **Location:** `database/database.sqlite`
- **Migrations:** All required tables and columns are created

---

## Customization Guide

### To Add More Admin Users:
Edit `database/seeders/UserSeeder.php` and add more entries, then run:
```bash
php artisan db:seed --class=UserSeeder
```

### To Modify Dashboard Content:
- Admin: Edit `resources/views/admin/dashboard.blade.php`
- User: Edit `resources/views/user/dashboard.blade.php`

### To Update Styles:
- Admin Styles: `public/css/admin-style.css`
- User Styles: `public/css/user-style.css`

### To Add Backend Functionality:
- Modify controllers in `app/Http/Controllers/`
- Update JavaScript logic in `public/js/`
- Create database models as needed

---

## Development Notes

- All CSS and JavaScript assets from your HTML design have been integrated
- The application uses Blade templating for views
- CSRF protection is enabled on all forms
- Authentication middleware protects routes
- Role-based middleware ensures admin-only access

---

## Next Steps

1. Create your databases models and migrations for:
   - Elections
   - Candidates
   - Votes
   - Feedback
   
2. Add API endpoints or expand controller logic
3. Connect the JavaScript forms to Laravel backend
4. Add validation and business logic
5. Deploy to your preferred hosting platform

---

## Troubleshooting

### If the server doesn't start:
```bash
php artisan serve --port=8000
```

### If you get database errors:
```bash
php artisan migrate:fresh
php artisan db:seed --class=UserSeeder
```

### If CSS/JS aren't loading:
```bash
php artisan cache:clear
php artisan view:clear
```

---

## Support

For Laravel documentation: https://laravel.com/docs
For Breeze documentation: https://laravel.com/docs/starter-kits#breeze

Your application is ready to use! 🎉
