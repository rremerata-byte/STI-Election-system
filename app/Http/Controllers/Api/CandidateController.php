<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Candidate;
use Illuminate\Http\Request;

class CandidateController extends Controller
{
    public function index()
    {
        return response()->json(Candidate::with('election', 'votes')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'election_id' => 'required|exists:elections,id',
            'name' => 'required|string|max:255',
            'age' => 'nullable|integer|min:18|max:100',
            'course' => 'nullable|string|max:255',
            'position' => 'required|string|max:255',
            'party' => 'nullable|string|max:255',
            'bio' => 'nullable|string',
        ]);

        $candidate = Candidate::create($validated);
        return response()->json($candidate, 201);
    }

    public function show(Candidate $candidate)
    {
        return response()->json($candidate->load('election', 'votes'));
    }

    public function update(Request $request, Candidate $candidate)
    {
        $validated = $request->validate([
            'name' => 'string|max:255',
            'age' => 'nullable|integer|min:18|max:100',
            'course' => 'nullable|string|max:255',
            'position' => 'string|max:255',
            'party' => 'nullable|string|max:255',
            'bio' => 'nullable|string',
        ]);

        $candidate->update($validated);
        return response()->json($candidate);
    }

    public function destroy(Candidate $candidate)
    {
        $candidate->delete();
        return response()->json(null, 204);
    }

    public function getByElection($electionId)
    {
        $candidates = Candidate::where('election_id', $electionId)
            ->with('votes')
            ->get()
            ->map(function ($candidate) {
                return [
                    'id' => $candidate->id,
                    'name' => $candidate->name,
                    'position' => $candidate->position,
                    'party' => $candidate->party,
                    'bio' => $candidate->bio,
                    'votes' => $candidate->votes()->count(),
                ];
            });

        return response()->json($candidates);
    }
}
