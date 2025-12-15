<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ config('app.name', 'Laravel') }} - Admin Dashboard</title>
    <link rel="stylesheet" href="{{ asset('css/admin-style.css') }}">
    @stack('styles')
</head>
<body>
    <!-- Header -->
    <header class="header">
        <div class="header-content">
            <div class="header-left">
                <button class="sidebar-toggle" id="sidebarToggle">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <h1 class="header-title">Admin Dashboard</h1>
            </div>
            <div class="header-right">
                <div class="user-info">
                    <span class="user-name">{{ Auth::user()->name }}</span>
                    <div class="user-avatar">{{ strtoupper(substr(Auth::user()->name, 0, 1)) }}</div>
                </div>
                <form method="POST" action="{{ route('logout') }}" style="display: inline;">
                    @csrf
                    <button type="submit" class="logout-button">Logout</button>
                </form>
            </div>
        </div>
    </header>

    <!-- Sidebar -->
    <aside class="sidebar" id="sidebar">
        <nav class="sidebar-nav">
            <ul class="nav-list">
                <li class="nav-item">
                    <a href="{{ route('admin.dashboard') }}" class="nav-link {{ request()->routeIs('admin.dashboard') ? 'active' : '' }}" data-panel="home">
                        <span class="nav-icon">🏠</span>
                        <span class="nav-text">Home</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link" data-panel="election-setup">
                        <span class="nav-icon">⚙️</span>
                        <span class="nav-text">Election Setup & Management</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link" data-panel="candidate-management">
                        <span class="nav-icon">👤</span>
                        <span class="nav-text">Candidate Management</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link" data-panel="view-result">
                        <span class="nav-icon">📊</span>
                        <span class="nav-text">View Result</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link" data-panel="view-voters">
                        <span class="nav-icon">👥</span>
                        <span class="nav-text">View Voters</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link" data-panel="view-feedback">
                        <span class="nav-icon">💬</span>
                        <span class="nav-text">View Feedback</span>
                    </a>
                </li>
            </ul>
        </nav>
    </aside>

    <!-- Main Content -->
    <main class="main-content" id="mainContent">
        @yield('content')
    </main>

    <script src="{{ asset('js/admin-script.js') }}"></script>
    @stack('scripts')
</body>
</html>
