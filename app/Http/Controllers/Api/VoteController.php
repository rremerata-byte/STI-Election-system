<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Vote;
use Illuminate\Http\Request;

class VoteController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'election_id' => 'required|exists:elections,id',
            'candidate_id' => 'required|exists:candidates,id',
            'position' => 'required|string|max:255',
        ]);

        // Check if user already voted for this position in this election
        $existingVote = Vote::where('user_id', auth()->id())
            ->where('election_id', $validated['election_id'])
            ->where('position', $validated['position'])
            ->first();

        if ($existingVote) {
            // Update existing vote
            $existingVote->update([
                'candidate_id' => $validated['candidate_id'],
                'voted_at' => now(),
            ]);
            return response()->json($existingVote);
        }

        // Create new vote
        $vote = Vote::create([
            'user_id' => auth()->id(),
            'election_id' => $validated['election_id'],
            'candidate_id' => $validated['candidate_id'],
            'position' => $validated['position'],
            'voted_at' => now(),
        ]);

        return response()->json($vote, 201);
    }

    public function getUserVotes($electionId)
    {
        $votes = Vote::where('election_id', $electionId)
            ->where('user_id', auth()->id())
            ->with(['candidate'])
            ->get()
            ->map(function ($vote) {
                return [
                    'id' => $vote->id,
                    'position' => $vote->position,
                    'candidate' => [
                        'id' => $vote->candidate->id,
                        'name' => $vote->candidate->name,
                        'party' => $vote->candidate->party,
                    ],
                    'voted_at' => $vote->voted_at,
                ];
            });

        return response()->json($votes);
    }

    public function getResults($electionId)
    {
        $votes = Vote::where('election_id', $electionId)
            ->with('candidate')
            ->get()
            ->groupBy('position')
            ->map(function ($positionVotes) {
                return $positionVotes->groupBy('candidate_id')
                    ->map(function ($candidateVotes) {
                        $candidate = $candidateVotes->first()->candidate;
                        return [
                            'candidate_id' => $candidate->id,
                            'name' => $candidate->name,
                            'party' => $candidate->party,
                            'votes' => $candidateVotes->count(),
                        ];
                    })
                    ->sortByDesc('votes')
                    ->values();
            });

        return response()->json($votes);
    }

    public function getOverallResults($electionId)
    {
        $allVotes = Vote::where('election_id', $electionId)->count();
        $positions = Vote::where('election_id', $electionId)
            ->distinct('position')
            ->pluck('position');

        $results = [];
        foreach ($positions as $position) {
            $positionVotes = Vote::where('election_id', $electionId)
                ->where('position', $position)
                ->with('candidate')
                ->get()
                ->groupBy('candidate_id');

            $candidates = $positionVotes->map(function ($votes) use ($allVotes) {
                $candidate = $votes->first()->candidate;
                $voteCount = $votes->count();
                return [
                    'id' => $candidate->id,
                    'name' => $candidate->name,
                    'party' => $candidate->party,
                    'votes' => $voteCount,
                    'percentage' => $allVotes > 0 ? round(($voteCount / $allVotes) * 100, 2) : 0,
                ];
            })->sortByDesc('votes')->values();

            $results[$position] = [
                'position' => $position,
                'total_votes' => $positionVotes->sum(function ($group) {
                    return $group->count();
                }),
                'candidates' => $candidates,
            ];
        }

        return response()->json($results);
    }

    public function destroy($id)
    {
        $vote = Vote::findOrFail($id);
        $vote->delete();
        return response()->json(['message' => 'Vote deleted successfully']);
    }
}
