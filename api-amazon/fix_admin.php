<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$user = \App\Models\User::where('email', 'admin@example.com')->first();
if ($user) {
    $user->is_admin = true;
    $user->save();
    echo "Admin user updated successfully.\n";
} else {
    echo "Admin user not found.\n";
}
