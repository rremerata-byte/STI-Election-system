<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>STI Student Portal Dashboard (E-Voting)</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <link rel="stylesheet" href="{{ asset('css/user-style.css') }}">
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
                    <li class="p-3 rounded-lg sidebar-link active" data-content="dashboard">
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
                        <button type="submit" class="w-full py-2 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700 transition">
                            <i class="fas fa-sign-out-alt mr-2"></i> Log Out
                        </button>
                    </form>
                </div>
            </nav>

            <main class="flex-grow p-4 md:p-8 overflow-y-auto">
                
                <div class="bg-white p-4 rounded-lg shadow-md mb-6 lg:mb-8 sticky top-0 z-10">
                    <h1 id="main-header" class="text-2xl md:text-3xl font-bold text-[var(--sti-blue-dark)]">Dashboard</h1>
                </div>

                <div id="dashboard-content" class="space-y-8">
                    
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div class="bg-[#4285F4] text-white p-6 rounded-xl shadow-lg flex flex-col justify-between h-32">
                            <span class="text-sm font-light">Total Voters</span>
                            <span class="text-4xl font-extrabold" id="total-voters">0</span>
                        </div>
                        <div class="bg-[#F4B400] text-white p-6 rounded-xl shadow-lg flex flex-col justify-between h-32">
                            <span class="text-sm font-light">Active Elections</span>
                            <span class="text-4xl font-extrabold" id="active-elections">0</span>
                        </div>
                        <div class="bg-[#34A853] text-white p-6 rounded-xl shadow-lg flex flex-col justify-between h-32">
                            <span class="text-sm font-light">Votes Cast</span>
                            <span class="text-4xl font-extrabold" id="votes-cast">0</span>
                        </div>
                        <button class="bg-[var(--sti-yellow-lime)] text-[var(--sti-blue-dark)] p-6 rounded-xl shadow-lg flex items-center justify-center h-32 cursor-pointer hover:bg-yellow-400 transition transform hover:scale-[1.02] vote-btn" data-position="President">
                            <span class="text-3xl font-extrabold uppercase">Vote</span>
                        </button>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        <div class="lg:col-span-2 space-y-6">
                            <div class="flex items-center justify-between gap-4">
                                <h2 class="text-xl font-bold text-gray-700">Elections (Active)</h2>
                                <div class="bg-white p-3 rounded-lg shadow-md" style="display:none;" id="election-selector-box">
                                    <div style="display: flex; align-items: center; gap: 10px;">
                                        <label for="election-selector" style="font-weight: 600; color: #1f2937; white-space: nowrap;">Select:</label>
                                        <select id="election-selector" style="padding: 6px 10px; border: 2px solid #e5e7eb; border-radius: 6px; font-size: 14px; cursor: pointer;">
                                            <option value="">Choose an election...</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div id="election-list-container">
                                <div class="space-y-4 pr-4">
                                    <!-- Elections loaded dynamically -->
                                </div>
                            </div>
                        </div>

                        <div class="chart-card">
                            <h2 id="voter-activity-title" class="text-lg font-semibold text-gray-700 mb-4">Voter Activity</h2>
                            
                            <svg id="voter-activity-chart" viewBox="0 0 300 150" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                                <!-- Chart will be rendered dynamically -->
                            </svg>
                            <div class="h-3 w-full border-t border-gray-300"></div>
                        </div>
                    </div>
                    
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div class="lg:col-span-2"></div>
                        
                        <div class="chart-card">
                            <h2 id="president-chart-title" class="text-lg font-semibold text-gray-700 mb-4">Votes per Candidate (President)</h2>
                            
                            <svg id="president-votes-chart" viewBox="0 0 300 200" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                                <!-- Chart will be rendered dynamically -->
                            </svg>
                        </div>
                    </div>

                </div>

                <!-- Voting View -->
                <div id="voting-view" class="hidden h-full">
                    <div id="voting-card" class="bg-[var(--sti-red)] text-white p-8 rounded-xl shadow-2xl h-full flex flex-col justify-between relative">
                        <h2 id="vote-position-title" class="text-3xl font-bold mb-8">President</h2>
                        
                        <form id="candidate-form" class="space-y-12 flex-grow max-w-lg">
                            <div id="candidates-list"></div>
                        </form>
                        
                        <button id="submit-vote-btn" class="absolute bottom-8 right-8 py-3 px-10 rounded-lg bg-[var(--sti-yellow-lime)] text-[var(--sti-blue-dark)] font-extrabold text-lg uppercase shadow-lg hover:bg-yellow-400 transition duration-150 transform hover:scale-[1.05]">
                            Submit
                        </button>
                    </div>
                </div>

                <!-- Confirmation View -->
                <div id="confirmation-view" class="hidden h-full">
                    <div class="bg-white p-8 rounded-xl shadow-2xl h-full flex flex-col justify-between items-center relative text-center">
                        <div class="flex-grow flex flex-col items-center justify-center space-y-8">
                            <div class="checkmark-circle">
                                <svg class="w-12 h-12 text-white checkmark-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="M5 13l4 4L19 7"></path></svg>
                            </div>
                            <p class="text-2xl text-gray-700 font-semibold">Your vote has been submitted successfully</p>
                        </div>
                        
                        <button id="return-dashboard-btn" class="py-3 px-10 rounded-lg bg-[var(--sti-yellow-lime)] text-[var(--sti-blue-dark)] font-extrabold text-lg uppercase shadow-lg hover:bg-yellow-400 transition duration-150 transform hover:scale-[1.05] absolute bottom-8 right-8">
                            Return
                        </button>
                    </div>
                </div>

                <!-- Elections Schedule View -->
                <div id="elections-schedule-view" class="hidden">
                    <h2 class="text-xl font-bold text-gray-700 mb-4">Elections Schedule</h2>
                    <div class="bg-white p-6 rounded-xl shadow-lg overflow-x-auto">
                        <table class="schedule-table w-full text-left text-gray-700 whitespace-nowrap">
                            <thead class="bg-[var(--table-header-bg)] text-sm font-semibold uppercase tracking-wider text-gray-600">
                                <tr>
                                    <th>Election Name</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody id="elections-table-body"></tbody>
                        </table>
                    </div>
                </div>

                <!-- Candidates Search View -->
                <div id="candidates-search-view" class="hidden h-full flex flex-col relative">
                    <div class="mb-6 bg-white p-4 rounded-lg shadow-md" id="candidate-election-selector-box" style="display:none;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <label for="candidate-election-selector" style="font-weight: 600; color: #1f2937; white-space: nowrap;">Select Election:</label>
                            <select id="candidate-election-selector" style="padding: 8px 12px; border: 2px solid #e5e7eb; border-radius: 6px; font-size: 14px; cursor: pointer;">
                                <option value="">Choose an election...</option>
                            </select>
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row items-end mb-8 relative">
                        <div class="w-full relative">
                            <input type="text" id="candidate-search-input" placeholder="Search Position (e.g., President)" class="w-full p-4 pl-12 rounded-xl text-lg border-2 border-gray-300 focus:border-[var(--sti-blue-dark)] focus:ring-0 shadow-md transition duration-150">
                            <i class="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
                        </div>
                        <button id="candidate-search-btn" class="w-full md:w-auto mt-4 md:mt-0 md:ml-4 py-3 px-8 rounded-lg bg-[var(--sti-yellow-lime)] text-[var(--sti-blue-dark)] font-extrabold text-lg uppercase shadow-lg hover:bg-yellow-400 transition duration-150 transform hover:scale-[1.01]">
                            Enter
                        </button>
                    </div>
                    <div class="flex-grow flex items-start justify-center pt-12 text-gray-500 text-lg" id="search-instructions">
                        Select an election and enter a position (e.g., "President" or "Treasurer") to view candidate details.
                    </div>
                </div>

                <!-- Candidate Details View -->
                <div id="candidate-details-view" class="hidden h-full flex flex-col relative">
                    <div class="flex flex-col md:flex-row items-end mb-8 relative">
                        <div class="w-full relative">
                            <input type="text" id="candidate-details-search-input" value="" disabled class="w-full p-4 pl-12 rounded-xl text-lg border-2 border-gray-300 bg-white/70 shadow-md">
                            <i class="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
                        </div>
                    </div>
                    <div class="flex-grow bg-white p-6 rounded-xl shadow-inner relative flex flex-col justify-start">
                        <div id="candidate-comparison-content" class="candidate-detail-container h-full"></div>
                        <button id="candidate-details-back-btn" class="py-3 px-10 rounded-lg bg-[var(--sti-yellow-lime)] text-[var(--sti-blue-dark)] font-extrabold text-lg uppercase shadow-lg hover:bg-yellow-400 transition duration-150 transform hover:scale-[1.05] absolute bottom-8 right-8">
                            Back
                        </button>
                    </div>
                </div>

                <!-- Results View -->
                <div id="results-view" class="hidden space-y-6 bg-[var(--results-bg)] p-4 rounded-xl shadow-inner">
                    <div class="mb-6 bg-white p-4 rounded-lg shadow-md" id="results-election-selector-box" style="display:none;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <label for="results-election-selector" style="font-weight: 600; color: #1f2937; white-space: nowrap;">Select Election:</label>
                            <select id="results-election-selector" style="padding: 8px 12px; border: 2px solid #e5e7eb; border-radius: 6px; font-size: 14px; cursor: pointer;">
                                <option value="">Choose an election...</option>
                            </select>
                        </div>
                    </div>
                    <div class="results-card">
                        <div class="flex justify-between items-start mb-6 border-b pb-4">
                            <div>
                                <h2 class="text-2xl font-bold text-[var(--sti-blue-dark)]">Official Election Results</h2>
                                <p class="text-sm text-gray-500" id="results-last-updated">Last Updated</p>
                            </div>
                        </div>
                        <div id="election-results-container" class="space-y-10"></div>
                    </div>
                </div>

                <!-- Your Vote View -->
                <div id="your-vote-view" class="hidden">
                    <div class="bg-white p-6 rounded-xl shadow-lg overflow-x-auto">
                        <table class="vote-table w-full text-left whitespace-nowrap">
                            <thead><tr><th class="w-1/4">Position</th><th class="w-1/3">Candidate</th><th class="w-1/4">Party</th><th class="w-1/6">Status</th></tr></thead>
                            <tbody id="vote-history-container"></tbody>
                        </table>
                    </div>
                </div>

                <!-- Security View -->
                <div id="security-view" class="hidden flex justify-center items-start pt-10">
                    <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
                        <h2 class="text-2xl font-bold text-gray-700 mb-6">Change Password</h2>
                        <form id="change-password-form" class="space-y-6">
                            <div class="grid grid-cols-2 gap-4 items-center">
                                <label for="current-password" class="text-lg text-gray-700 font-medium">Current Password</label>
                                <input type="password" id="current-password" required class="w-full p-3 rounded-lg border border-gray-300 focus:border-[var(--sti-blue-dark)] focus:ring-0 transition">
                            </div>
                            <div class="grid grid-cols-2 gap-4 items-center">
                                <label for="new-password" class="text-lg text-gray-700 font-medium">New Password</label>
                                <input type="password" id="new-password" required class="w-full p-3 rounded-lg border border-gray-300 focus:border-[var(--sti-blue-dark)] focus:ring-0 transition">
                            </div>
                            <div class="grid grid-cols-2 gap-4 items-center">
                                <label for="confirm-password" class="text-lg text-gray-700 font-medium">Confirm Password</label>
                                <input type="password" id="confirm-password" required class="w-full p-3 rounded-lg border border-gray-300 focus:border-[var(--sti-blue-dark)] focus:ring-0 transition">
                            </div>
                            <div class="pt-4 text-center">
                                <button type="submit" class="py-3 px-10 rounded-lg bg-[var(--sti-yellow-lime)] text-[var(--sti-blue-dark)] font-extrabold text-lg uppercase shadow-lg hover:bg-yellow-400 transition duration-150 transform hover:scale-[1.01]">
                                    Update Password
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Feedback View -->
                <div id="feedback-view" class="hidden flex justify-center items-start pt-10">
                    <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
                        <h2 class="text-2xl font-bold text-gray-700 mb-6">Send Feedback</h2>
                        <form id="feedback-form" class="space-y-6">
                            <div>
                                <label for="feedback-message" class="text-lg text-gray-700 font-medium mb-2 block">Your Message</label>
                                <textarea id="feedback-message" rows="8" required placeholder="Enter your comments or suggestions here..." class="w-full p-4 rounded-lg border border-gray-300 bg-gray-100 focus:border-[var(--sti-blue-dark)] focus:ring-0 transition resize-none"></textarea>
                            </div>
                            <div class="pt-4 text-left">
                                <button type="submit" class="py-3 px-10 rounded-lg bg-[var(--sti-yellow-lime)] text-[var(--sti-blue-dark)] font-extrabold text-lg uppercase shadow-lg hover:bg-yellow-400 transition duration-150 transform hover:scale-[1.01]">
                                    Send
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Profile View -->
                <div id="profile-view" class="hidden flex justify-center items-start pt-10">
                    <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl">
                        <h2 class="text-2xl font-bold text-gray-700 mb-6">My Profile</h2>
                        <form id="profile-form" class="space-y-6">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label for="profile-name" class="text-sm font-semibold text-gray-700 mb-2 block">Full Name</label>
                                    <input type="text" id="profile-name" required class="w-full p-3 rounded-lg border border-gray-300 focus:border-[var(--sti-blue-dark)] focus:ring-0 transition" value="{{ Auth::user()->name }}">
                                </div>
                                <div>
                                    <label for="profile-email" class="text-sm font-semibold text-gray-700 mb-2 block">Email Address</label>
                                    <input type="email" id="profile-email" required class="w-full p-3 rounded-lg border border-gray-300 focus:border-[var(--sti-blue-dark)] focus:ring-0 transition bg-gray-50" value="{{ Auth::user()->email }}" readonly>
                                </div>
                                <div>
                                    <label for="profile-course" class="text-sm font-semibold text-gray-700 mb-2 block">Course</label>
                                    <input type="text" id="profile-course" class="w-full p-3 rounded-lg border border-gray-300 focus:border-[var(--sti-blue-dark)] focus:ring-0 transition" value="{{ Auth::user()->course ?? '' }}">
                                </div>
                                <div>
                                    <label for="profile-student-id" class="text-sm font-semibold text-gray-700 mb-2 block">Student ID</label>
                                    <input type="text" id="profile-student-id" class="w-full p-3 rounded-lg border border-gray-300 bg-gray-50" value="{{ Auth::user()->id }}" readonly>
                                </div>
                            </div>
                            
                            <div class="border-t pt-6 mt-6">
                                <h3 class="text-lg font-semibold text-gray-700 mb-4">Account Information</h3>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span class="text-gray-600">Member Since:</span>
                                        <span class="font-semibold text-gray-800 ml-2">{{ Auth::user()->created_at->format('M d, Y') }}</span>
                                    </div>
                                    <div>
                                        <span class="text-gray-600">Account Status:</span>
                                        <span class="font-semibold text-green-600 ml-2">Active</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="pt-4 flex gap-4">
                                <button type="submit" class="py-3 px-10 rounded-lg bg-[var(--sti-yellow-lime)] text-[var(--sti-blue-dark)] font-extrabold text-lg uppercase shadow-lg hover:bg-yellow-400 transition duration-150 transform hover:scale-[1.01]">
                                    Update Profile
                                </button>
                                <button type="button" id="cancel-profile-btn" class="py-3 px-10 rounded-lg bg-gray-200 text-gray-700 font-bold text-lg uppercase shadow-lg hover:bg-gray-300 transition duration-150">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

            </main>
        </div>
    </div>

    <script>
        // Store user data for JavaScript access
        const userData = {
            name: "{{ Auth::user()->name }}",
            email: "{{ Auth::user()->email }}",
            course: "{{ Auth::user()->course ?? '' }}",
            id: {{ Auth::user()->id }}
        };
    </script>
    <script src="{{ asset('js/api-helper.js') }}"></script>
    <script src="{{ asset('js/user-dashboard.js') }}"></script>
</body>
</html>
