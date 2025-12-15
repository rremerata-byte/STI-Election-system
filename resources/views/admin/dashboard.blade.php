@extends('layouts.admin')

@section('content')

<!-- Success/Error Messages -->
@if($message = Session::get('success'))
    <div style="background-color: #d4edda; color: #155724; padding: 15px; margin: 15px; border-radius: 5px; border: 1px solid #c3e6cb;">
        <strong>✓ Success!</strong> {{ $message }}
    </div>
@endif

@if($message = Session::get('error'))
    <div style="background-color: #f8d7da; color: #721c24; padding: 15px; margin: 15px; border-radius: 5px; border: 1px solid #f5c6cb;">
        <strong>✗ Error!</strong> {{ $message }}
    </div>
@endif

<div class="panel active" id="panel-home">
    <div class="panel-header">
        <h2>Home</h2>
    </div>
    <div class="panel-body">
        <div class="welcome-section">
            <h3>Welcome to Admin Dashboard</h3>
            <p>Manage your election system from this centralized dashboard.</p>
        </div>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon">📊</div>
                <div class="stat-info">
                    <h4>Active Elections</h4>
                    <p class="stat-value">{{ $activeElections ?? 0 }}</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">👤</div>
                <div class="stat-info">
                    <h4>Total Candidates</h4>
                    <p class="stat-value">{{ $totalCandidates ?? 0 }}</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">👥</div>
                <div class="stat-info">
                    <h4>Total Voters</h4>
                    <p class="stat-value">{{ $totalVoters ?? 0 }}</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">💬</div>
                <div class="stat-info">
                    <h4>Feedback Received</h4>
                    <p class="stat-value">{{ $totalFeedback ?? 0 }}</p>
                </div>
            </div>
        </div>
    </div>
</div>

@include('admin.election')
@include('admin.candidate')
@include('admin.result')
@include('admin.voter')
@include('admin.feedback')

@endsection
