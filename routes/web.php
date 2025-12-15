<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\UserDashboardController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect()->route('login');
});

// User Dashboard Routes
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        if (auth()->user()->isAdmin()) {
            return redirect()->route('admin.dashboard');
        }
        return app(UserDashboardController::class)->index();
    })->name('dashboard');
});

// Admin Dashboard Routes
Route::middleware(['auth', 'verified', \App\Http\Middleware\AdminMiddleware::class])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
    
    // Election routes
    Route::post('/elections', [AdminController::class, 'storeElection'])->name('election.store');
    Route::put('/elections/{election}', [AdminController::class, 'updateElection'])->name('election.update');
    Route::delete('/elections/{election}', [AdminController::class, 'destroyElection'])->name('election.destroy');
    
    // Candidate routes
    Route::post('/candidates', [AdminController::class, 'storeCandidate'])->name('candidate.store');
    Route::put('/candidates/{candidate}', [AdminController::class, 'updateCandidate'])->name('candidate.update');
    Route::delete('/candidates/{candidate}', [AdminController::class, 'destroyCandidate'])->name('candidate.destroy');
    
    // Voter routes
    Route::delete('/voters/{voter}/votes', [AdminController::class, 'deleteVoterVotes'])->name('voter.delete-votes');
});

// Profile Routes
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';

// API Routes
Route::middleware(['auth', 'verified'])->prefix('api')->group(function () {
    // Elections API
    Route::get('/elections', [App\Http\Controllers\Api\ElectionController::class, 'index']);
    Route::get('/elections/active', [App\Http\Controllers\Api\ElectionController::class, 'getActive']);
    Route::get('/elections/{election}', [App\Http\Controllers\Api\ElectionController::class, 'show']);
    
    // Admin only
    Route::middleware(\App\Http\Middleware\AdminMiddleware::class)->group(function () {
        Route::post('/elections', [App\Http\Controllers\Api\ElectionController::class, 'store']);
        Route::put('/elections/{election}', [App\Http\Controllers\Api\ElectionController::class, 'update']);
        Route::delete('/elections/{election}', [App\Http\Controllers\Api\ElectionController::class, 'destroy']);
    });

    // Candidates API
    Route::get('/candidates', [App\Http\Controllers\Api\CandidateController::class, 'index']);
    Route::get('/candidates/election/{electionId}', [App\Http\Controllers\Api\CandidateController::class, 'getByElection']);
    Route::get('/candidates/{candidate}', [App\Http\Controllers\Api\CandidateController::class, 'show']);
    
    // Admin only
    Route::middleware(\App\Http\Middleware\AdminMiddleware::class)->group(function () {
        Route::post('/candidates', [App\Http\Controllers\Api\CandidateController::class, 'store']);
        Route::put('/candidates/{candidate}', [App\Http\Controllers\Api\CandidateController::class, 'update']);
        Route::delete('/candidates/{candidate}', [App\Http\Controllers\Api\CandidateController::class, 'destroy']);
    });

    // Votes API
    Route::post('/votes', [App\Http\Controllers\Api\VoteController::class, 'store']);
    Route::get('/votes/election/{electionId}', [App\Http\Controllers\Api\VoteController::class, 'getUserVotes']);
    Route::get('/votes/results/{electionId}', [App\Http\Controllers\Api\VoteController::class, 'getResults']);
    Route::get('/votes/overall/{electionId}', [App\Http\Controllers\Api\VoteController::class, 'getOverallResults']);
    Route::delete('/votes/{vote}', [App\Http\Controllers\Api\VoteController::class, 'destroy']);

    // Feedback API
    Route::post('/feedback', [App\Http\Controllers\Api\FeedbackController::class, 'store']);
    Route::get('/feedback', [App\Http\Controllers\Api\FeedbackController::class, 'getUserFeedback']);
    
    // User Profile API
    Route::put('/user/profile', [App\Http\Controllers\Api\UserController::class, 'updateProfile']);
    
    // Users API (Admin only)
    Route::middleware(\App\Http\Middleware\AdminMiddleware::class)->group(function () {
        Route::get('/users', [App\Http\Controllers\Api\UserController::class, 'index']);
        Route::get('/feedback/all', [App\Http\Controllers\Api\FeedbackController::class, 'index']);
    });
});
