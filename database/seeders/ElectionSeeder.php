<?php

namespace Database\Seeders;

use App\Models\Election;
use App\Models\Candidate;
use Illuminate\Database\Seeder;

class ElectionSeeder extends Seeder
{
    public function run(): void
    {
        // Create elections
        $positions = [
            'President',
            'Vice President',
            'Secretary',
            'Treasurer',
            'Auditor',
            'P.I.O',
            'Business Manager',
            'Peace Officer'
        ];

        $election = Election::create([
            'name' => 'STI Student Council Elections 2025',
            'start_date' => now()->addDays(1)->startOfDay(),
            'end_date' => now()->addDays(8)->endOfDay(),
            'status' => 'active',
            'description' => 'General election for STI Student Council positions',
        ]);

        // Sample candidates
        $candidatesData = [
            'President' => [
                ['name' => 'Princess Ablan', 'age' => 23, 'course' => 'BSIT - 4A', 'party' => 'Mango'],
                ['name' => 'Marianne Tropia', 'age' => 22, 'course' => 'BSHM - 4A', 'party' => 'Apple'],
            ],
            'Vice President' => [
                ['name' => 'Cecille Tacorda', 'age' => 21, 'course' => 'BSCS - 3B', 'party' => 'Grapes'],
                ['name' => 'Ronalyn Bogals', 'age' => 24, 'course' => 'BSA - 5A', 'party' => 'Banana'],
            ],
            'Secretary' => [
                ['name' => 'Cath Cruz', 'age' => 20, 'course' => 'BSBA - 3A', 'party' => 'Apple'],
                ['name' => 'Jerome Lopez', 'age' => 21, 'course' => 'BSEd - 4B', 'party' => 'Mango'],
            ],
            'Treasurer' => [
                ['name' => 'Joyce Gonzales', 'age' => 22, 'course' => 'BS Accountancy - 4A', 'party' => 'Apple'],
                ['name' => 'Michael Chen', 'age' => 23, 'course' => 'BSIT - 4B', 'party' => 'Banana'],
            ],
            'Auditor' => [
                ['name' => 'Andrea Brillantes', 'age' => 19, 'course' => 'BSBA - 2A', 'party' => 'Apple'],
                ['name' => 'Seth Fedelin', 'age' => 20, 'course' => 'BSIT - 2B', 'party' => 'Mango'],
            ],
            'P.I.O' => [
                ['name' => 'John Lloyd Cruz', 'age' => 24, 'course' => 'BSCS - 4C', 'party' => 'Apple'],
                ['name' => 'Bea Alonzo', 'age' => 23, 'course' => 'BSBA - 4A', 'party' => 'Mango'],
                ['name' => 'Zanjoe Marudo', 'age' => 22, 'course' => 'BSA - 3B', 'party' => 'Banana'],
            ],
            'Business Manager' => [
                ['name' => 'Kim Chiu', 'age' => 21, 'course' => 'BSM - 3A', 'party' => 'Apple'],
                ['name' => 'Gerald Anderson', 'age' => 22, 'course' => 'BSIT - 3C', 'party' => 'Mango'],
            ],
            'Peace Officer' => [
                ['name' => 'Coco Martin', 'age' => 25, 'course' => 'BSCRIM - 4A', 'party' => 'Apple'],
                ['name' => 'Angel Locsin', 'age' => 24, 'course' => 'BSCS - 4B', 'party' => 'Mango'],
                ['name' => 'Jane de Leon', 'age' => 20, 'course' => 'BSIT - 2A', 'party' => 'Banana'],
            ],
        ];

        foreach ($candidatesData as $position => $candidates) {
            foreach ($candidates as $candidate) {
                Candidate::create([
                    'election_id' => $election->id,
                    'name' => $candidate['name'],
                    'age' => $candidate['age'],
                    'course' => $candidate['course'],
                    'position' => $position,
                    'party' => $candidate['party'],
                    'bio' => 'Candidate for ' . $position,
                ]);
            }
        }
    }
}
