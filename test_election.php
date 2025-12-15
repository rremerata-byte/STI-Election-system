<?php
require __DIR__ . '/bootstrap/app.php';

$app = new \Illuminate\Foundation\Application(
    $_ENV['APP_BASE_PATH'] ?? dirname(__DIR__)
);

$app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$app->make(\Illuminate\Contracts\Console\Kernel::class)->call('tinker');
