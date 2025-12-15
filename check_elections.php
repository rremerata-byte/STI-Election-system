<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$app->make('Illuminate\Contracts\Console\Kernel')->bootstrap();

$elections = \App\Models\Election::all(['id', 'name', 'status', 'start_date', 'end_date']);
echo "Total Elections: " . count($elections) . "\n\n";
foreach ($elections as $e) {
    echo "ID: {$e->id}\n";
    echo "Name: {$e->name}\n";
    echo "Status: {$e->status}\n";
    echo "Start: {$e->start_date}\n";
    echo "End: {$e->end_date}\n";
    echo "---\n";
}
