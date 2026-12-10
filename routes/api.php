<?php

use App\Http\Controllers\Api\PunchWebhookController;
use Illuminate\Support\Facades\Route;

Route::post('/punch-machine/sync', [PunchWebhookController::class, 'sync'])
    ->middleware('throttle:120,1')
    ->name('api.punch-machine.sync');
