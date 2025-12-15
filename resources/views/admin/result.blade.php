<div class="panel" id="panel-view-result">
    <div class="panel-header">
        <h2>View Result</h2>
    </div>
    <div class="panel-body">
        <style>
            .results-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: 18px;
            }
            .result-card {
                background: linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #0b1324 100%);
                color: #e2e8f0;
                border-radius: 12px;
                padding: 18px 18px 10px;
                box-shadow: 0 12px 30px rgba(15, 23, 42, 0.25);
                border: 1px solid rgba(226, 232, 240, 0.08);
            }
            .result-card h4 {
                margin: 0 0 10px;
                font-size: 18px;
                letter-spacing: 0.2px;
            }
            .position-block {
                background: rgba(226, 232, 240, 0.06);
                border: 1px solid rgba(226, 232, 240, 0.08);
                border-radius: 10px;
                padding: 10px 12px;
                margin-bottom: 10px;
            }
            .position-title {
                display: flex;
                align-items: center;
                gap: 8px;
                font-weight: 600;
                color: #f1f5f9;
                margin: 0 0 8px;
            }
            .position-title .pill {
                background: #22c55e;
                color: #0b1324;
                border-radius: 999px;
                padding: 2px 10px;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.3px;
            }
            .candidate-row {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 8px 0;
                border-bottom: 1px solid rgba(226, 232, 240, 0.07);
            }
            .candidate-row:last-child { border-bottom: none; }
            .candidate-meta { display: flex; flex-direction: column; gap: 2px; }
            .candidate-name { font-weight: 700; color: #e2e8f0; }
            .candidate-party { color: #94a3b8; font-size: 13px; }
            .vote-badge {
                background: #f8fafc;
                color: #0f172a;
                border-radius: 999px;
                padding: 6px 12px;
                font-weight: 700;
                font-size: 13px;
                box-shadow: 0 6px 16px rgba(15, 23, 42, 0.25);
            }
            .empty-copy {
                margin: 4px 0 0;
                color: #cbd5e1;
                font-size: 13px;
            }
        </style>

        <div class="results-header" style="margin-bottom: 16px;">
            <h3 style="margin: 0; font-size: 20px; color: #0f172a;">Election Results</h3>
        </div>

        @if(count($results) > 0)
            <div class="results-grid">
                @foreach($results as $electionId => $data)
                    <div class="result-card">
                        <h4>{{ $data['election']->name }}</h4>
                        @forelse($data['positions'] as $position => $candidates)
                            <div class="position-block">
                                <div class="position-title">
                                    <span>{{ $position }}</span>
                                    <span class="pill">{{ $candidates->count() }} cand.</span>
                                </div>
                                @if($candidates->count() > 0)
                                    @foreach($candidates as $candidate)
                                        <div class="candidate-row">
                                            <div class="candidate-meta">
                                                <span class="candidate-name">{{ $candidate['name'] }}</span>
                                                <span class="candidate-party">{{ $candidate['party'] ?? 'Independent' }}</span>
                                            </div>
                                            <span class="vote-badge">{{ $candidate['votes'] }} vote{{ $candidate['votes'] == 1 ? '' : 's' }}</span>
                                        </div>
                                    @endforeach
                                @else
                                    <p class="empty-copy">No votes for this position yet.</p>
                                @endif
                            </div>
                        @empty
                            <p class="empty-copy">No positions available for this election yet.</p>
                        @endforelse
                    </div>
                @endforeach
            </div>
        @else
            <div class="empty-state" style="background:#f8fafc;border:1px dashed #cbd5e1;padding:18px;border-radius:10px;color:#475569;">
                <p style="margin:0;">No election results available. Create elections and add candidates to see results.</p>
            </div>
        @endif
    </div>
</div>

