<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>{{ config('app.name', 'Laravel') }} - STI Student Portal</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="{{ asset('css/user-style.css') }}">
    @stack('styles')
</head>
<body class="font-inter h-screen flex flex-col bg-[var(--dashboard-bg)]">
    <div id="app-container" class="h-full w-full">
        <div id="dashboard-screen" class="h-full flex flex-col lg:flex-row bg-[var(--dashboard-bg)]">
            <nav class="bg-[var(--sidebar-bg)] w-full lg:w-64 flex-shrink-0 p-4 pt-0 shadow-lg lg:h-full overflow-y-auto">
                <div id="sidebar-profile-link" class="flex items-center p-3 mb-6 bg-white shadow-sm -mx-4 sticky top-0 z-20 cursor-pointer hover:bg-gray-100 transition duration-150">
                    <svg class="w-8 h-8 mr-2" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="50" fill="var(--sti-yellow-lime)"/>
                        <text x="50" y="60" font-family="Arial, sans-serif" font-size="45" font-weight="bold" text-anchor="middle" fill="var(--sti-blue-dark)">STI</text>
                    </svg>
                    <span id="sidebar-user-name" class="font-bold text-lg text-[var(--sti-blue-dark)]">{{ Auth::user()->name }}</span>
                </div>

                <ul class="space-y-1">
                    <li class="p-3 rounded-lg sidebar-link {{ request()->routeIs('dashboard') ? 'active' : '' }}" data-content="dashboard">
                        <i class="fas fa-home mr-3 w-5 text-[var(--sti-blue-dark)]"></i>
                        <span class="text-gray-800">Dashboard</span>
                    </li>
                    <li class="p-3 rounded-lg sidebar-link" data-content="elections">
                        <i class="fas fa-tasks mr-3 w-5"></i>
                        <span class="text-gray-700">Elections</span>
                    </li>
                    <li class="p-3 rounded-lg sidebar-link" data-content="candidates">
                        <i class="fas fa-users mr-3 w-5"></i>
                        <span class="text-gray-700">Candidates</span>
                    </li>
                    <li class="p-3 rounded-lg sidebar-link" data-content="results">
                        <i class="fas fa-poll mr-3 w-5"></i>
                        <span class="text-gray-700">Results</span>
                    </li>
                    <li class="p-3 rounded-lg sidebar-link" data-content="your-vote">
                        <i class="fas fa-vote-yea mr-3 w-5"></i>
                        <span class="text-gray-700">Your Vote</span>
                    </li>
                    <li class="p-3 rounded-lg sidebar-link" data-content="security">
                        <i class="fas fa-shield-alt mr-3 w-5"></i>
                        <span class="text-gray-700">Security</span>
                    </li>
                    <li class="p-3 rounded-lg sidebar-link" data-content="feedback">
                        <i class="fas fa-comment-alt mr-3 w-5"></i>
                        <span class="text-gray-700">Feedback</span>
                    </li>
                </ul>
                
                <div class="mt-8">
                    <form method="POST" action="{{ route('logout') }}">
                        @csrf
                        <button type="submit" id="dashboard-signout-btn" class="w-full py-2 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700 transition">
                            <i class="fas fa-sign-out-alt mr-2"></i> Log Out
                        </button>
                    </form>
                </div>
            </nav>
            
            <main class="flex-grow p-4 md:p-8 overflow-y-auto">
                <div class="bg-white p-4 rounded-lg shadow-md mb-6 lg:mb-8 sticky top-0 z-10">
                    <h1 id="main-header" class="text-2xl md:text-3xl font-bold text-[var(--sti-blue-dark)]">@yield('header', 'Dashboard')</h1>
                </div>

                @yield('content')
            </main>
        </div>
    </div>

    <script src="{{ asset('js/user-script.js') }}"></script>
    @stack('scripts')
</body>
</html>
