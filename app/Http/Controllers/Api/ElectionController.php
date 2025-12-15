<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Election;
use Illuminate\Http\Request;

class ElectionController extends Controller
{
    public function index()
    {
        return response()->json(Election::with('candidates', 'votes')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'start_date' => 'required|date_format:Y-m-d H:i',
            'end_date' => 'required|date_format:Y-m-d H:i|after:start_date',
            'status' => 'required|in:draft,active,completed',
            'description' => 'nullable|string',
        ]);

        $election = Election::create($validated);
        return response()->json($election, 201);
    }

    public function show(Election $election)
    {
        return response()->json($election->load('candidates', 'votes'));
    }

    public function update(Request $request, Election $election)
    {
        $validated = $request->validate([
            'name' => 'string|max:255',
            'start_date' => 'date_format:Y-m-d H:i',
            'end_date' => 'date_format:Y-m-d H:i|after:start_date',
            'status' => 'in:draft,active,completed',
            'description' => 'nullable|string',
        ]);

        $election->update($validated);
        return response()->json($election);
    }

    public function destroy(Election $election)
    {
        $election->delete();
        return response()->json(null, 204);
    }

    public function getActive()
    {
        // Return all elections with 'active' status regardless of date
        // This allows admin to create elections and see them immediately
        return response()->json(
            Election::where('status', 'active')
                ->with('candidates')
                ->get()
        );
    }
}
