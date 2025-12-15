<?php

namespace App\Http\Controllers;

use App\Models\Election;
use App\Models\Candidate;
use App\Models\Vote;
use App\Models\Feedback;
use App\Models\User;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function dashboard()
    {
        $data = [
            'activeElections' => Election::where('status', 'active')->count(),
            'totalCandidates' => Candidate::count(),
            'totalVoters' => Vote::distinct('user_id')->count(),
            'totalFeedback' => Feedback::count(),
            'elections' => Election::all(),
            'candidates' => Candidate::with('election')->get(),
            'voters' => User::where('role', 'user')->withCount(['votes'])->get(),
            'feedback' => Feedback::with('user')->get(),
            'results' => $this->getResults(),
        ];

        return view('admin.dashboard', $data);
    }

    public function storeElection(Request $request)
    {
        try {
            $validated = $request->validate([
                'electionName' => 'required|string|max:255',
                'startDate' => 'required|date',
                'startTime' => 'required|date_format:H:i',
                'endDate' => 'required|date|after:startDate',
                'endTime' => 'required|date_format:H:i',
                'electionStatus' => 'required|in:draft,active,completed',
            ]);

            Election::create([
                'name' => $validated['electionName'],
                'start_date' => $validated['startDate'] . ' ' . $validated['startTime'],
                'end_date' => $validated['endDate'] . ' ' . $validated['endTime'],
                'status' => $validated['electionStatus'],
            ]);

            return redirect()->route('admin.dashboard')->with('success', 'Election created successfully!');
        } catch (\Exception $e) {
            return redirect()->route('admin.dashboard')->with('error', 'Error creating election: ' . $e->getMessage());
        }
    }

    public function updateElection(Request $request, Election $election)
    {
        try {
            $validated = $request->validate([
                'electionName' => 'required|string|max:255',
                'startDate' => 'required|date',
                'startTime' => 'required|date_format:H:i',
                'endDate' => 'required|date|after:startDate',
                'endTime' => 'required|date_format:H:i',
                'electionStatus' => 'required|in:draft,active,completed',
            ]);

            $election->update([
                'name' => $validated['electionName'],
                'start_date' => $validated['startDate'] . ' ' . $validated['startTime'],
                'end_date' => $validated['endDate'] . ' ' . $validated['endTime'],
                'status' => $validated['electionStatus'],
            ]);

            return redirect()->route('admin.dashboard')->with('success', 'Election updated successfully!');
        } catch (\Exception $e) {
            return redirect()->route('admin.dashboard')->with('error', 'Error updating election: ' . $e->getMessage());
        }
    }

    public function destroyElection(Election $election)
    {
        $election->delete();
        return redirect()->route('admin.dashboard')->with('success', 'Election deleted successfully!');
    }

    public function storeCandidate(Request $request)
    {
        try {
            // Log incoming data to help diagnose election selection issues
            \Log::info('storeCandidate request', $request->all());

            // First validate without the exists rule
            $validated = $request->validate([
                'candidateName' => 'required|string|max:255',
                'candidateAge' => 'required|integer|min:18|max:100',
                'candidateCourse' => 'required|string|max:255',
                'candidatePosition' => 'required|string|max:255',
                // Allow string so it works for both int IDs and UUIDs
                'candidateElection' => 'required',
                'candidateParty' => 'required|string|max:255',
            ]);

            // Check if election exists
            $election = Election::find($validated['candidateElection']);
            if (!$election) {
                return redirect()->route('admin.dashboard')->with('error', 'Selected election does not exist. Please select a valid election.');
            }

            $candidate = Candidate::create([
                'name' => $validated['candidateName'],
                'age' => $validated['candidateAge'],
                'course' => $validated['candidateCourse'],
                'position' => $validated['candidatePosition'],
                'election_id' => $validated['candidateElection'],
                'party' => $validated['candidateParty'],
            ]);

            return redirect()->route('admin.dashboard')->with('success', 'Candidate added successfully!');
        } catch (\Illuminate\Validation\ValidationException $e) {
            return redirect()->route('admin.dashboard')->with('error', 'Validation error: ' . implode(', ', $e->errors()['candidateElection'] ?? []));
        } catch (\Exception $e) {
            return redirect()->route('admin.dashboard')->with('error', 'Error adding candidate: ' . $e->getMessage());
        }
    }

    public function updateCandidate(Request $request, Candidate $candidate)
    {
        try {
            $validated = $request->validate([
                'candidateName' => 'required|string|max:255',
                'candidateAge' => 'required|integer|min:18|max:100',
                'candidateCourse' => 'required|string|max:255',
                'candidatePosition' => 'required|string|max:255',
                'candidateElection' => 'required',
                'candidateParty' => 'required|string|max:255',
            ]);

            $election = Election::find($validated['candidateElection']);
            if (!$election) {
                return redirect()->route('admin.dashboard')->with('error', 'Selected election does not exist.');
            }

            $candidate->update([
                'name' => $validated['candidateName'],
                'age' => $validated['candidateAge'],
                'course' => $validated['candidateCourse'],
                'position' => $validated['candidatePosition'],
                'election_id' => $validated['candidateElection'],
                'party' => $validated['candidateParty'],
            ]);

            return redirect()->route('admin.dashboard')->with('success', 'Candidate updated successfully!');
        } catch (\Exception $e) {
            return redirect()->route('admin.dashboard')->with('error', 'Error updating candidate: ' . $e->getMessage());
        }
    }

    public function destroyCandidate(Candidate $candidate)
    {
        $candidate->delete();
        return redirect()->route('admin.dashboard')->with('success', 'Candidate deleted successfully!');
    }

    public function deleteVoterVotes(User $voter)
    {
        Vote::where('user_id', $voter->id)->delete();
        return redirect()->route('admin.dashboard')->with('success', 'Voter votes deleted successfully!');
    }

    private function getResults()
    {
        // Include all candidates (even with zero votes) and attach vote counts
        $elections = Election::with(['candidates' => function ($query) {
            $query->withCount('votes');
        }])->get();

        $results = [];

        foreach ($elections as $election) {
            $positions = $election->candidates
                ->groupBy('position')
                ->map(function ($candidates) {
                    return $candidates->map(function ($candidate) {
                        return [
                            'name' => $candidate->name,
                            'party' => $candidate->party,
                            'votes' => $candidate->votes_count ?? 0,
                        ];
                    })->sortByDesc('votes')->values();
                });

            $results[$election->id] = [
                'election' => $election,
                'positions' => $positions,
            ];
        }

        return $results;
    }
}
