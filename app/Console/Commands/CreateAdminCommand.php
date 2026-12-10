<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreateAdminCommand extends Command
{
    protected $signature = 'soultrain:create-admin {--name=} {--email=} {--password=}';

    protected $description = 'Create an administrator account for The Soul Train Gym & Spa';

    public function handle(): int
    {
        $name = $this->option('name') ?: $this->ask('Admin Name');
        $email = $this->option('email') ?: $this->ask('Admin Email');
        $password = $this->option('password') ?: $this->secret('Admin Password (min 8 characters)');

        if (strlen((string) $password) < 8) {
            $this->error('Password must be at least 8 characters.');
            return self::FAILURE;
        }

        if (User::query()->where('email', $email)->exists()) {
            $this->error('A user with this email already exists.');
            return self::FAILURE;
        }

        User::query()->create([
            'name' => $name,
            'email' => $email,
            'role' => 'admin',
            'is_active' => true,
            'password' => Hash::make($password),
        ]);

        $this->info("Admin account created for {$email}.");
        return self::SUCCESS;
    }
}
