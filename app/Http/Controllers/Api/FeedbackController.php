<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Feedback;
use Illuminate\Http\Request;

class FeedbackController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'message' => 'required|string|min:10|max:1000',
            'year' => 'nullable|string|max:50',
            'course' => 'nullable|string|max:255',
        ]);

        $feedback = Feedback::create([
            'user_id' => auth()->id(),
            ...$validated,
        ]);

        return response()->json($feedback, 201);
    }

    public function index()
    {
        return response()->json(
            Feedback::with('user')->latest()->get()
        );
    }

    public function getUserFeedback()
    {
        return response()->json(
            Feedback::where('user_id', auth()->id())->latest()->get()
        );
    }
}
