<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\MailConfigurator;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Inertia\Inertia;
use Inertia\Response;

class AuthController extends Controller
{
    public function showSetup(): Response|RedirectResponse
    {
        if (User::query()->where('role', 'admin')->exists()) {
            return redirect()->route('admin.login');
        }

        return Inertia::render('Admin/Setup');
    }

    public function storeSetup(Request $request): RedirectResponse
    {
        if (User::query()->where('role', 'admin')->exists()) {
            return redirect()->route('admin.login');
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'email', 'max:160', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $user = User::query()->create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'role' => 'admin',
            'is_active' => true,
            'password' => Hash::make($validated['password']),
        ]);

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('admin.dashboard')
            ->with('success', 'Administrator account created. Welcome to The Soul Train Gym & Spa dashboard.');
    }

    public function showLogin(): Response|RedirectResponse
    {
        if (!User::query()->where('role', 'admin')->exists()) {
            return redirect()->route('admin.setup');
        }

        if (Auth::check() && Auth::user()->isAdmin()) {
            return redirect()->route('admin.dashboard');
        }

        return Inertia::render('Admin/Login');
    }

    public function login(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'login' => ['required', 'string'],
            'password' => ['required', 'string'],
        ]);

        $login = trim($validated['login']);
        $user = User::query()
            ->whereIn('role', ['admin', 'staff'])
            ->where(function ($q) use ($login) {
                $q->where('email', $login)->orWhere('name', $login);
            })
            ->first();

        if (!$user || !$user->is_active || !Hash::check($validated['password'], $user->password)) {
            return back()->withErrors([
                'login' => 'Invalid administrator credentials.',
            ])->onlyInput('login');
        }

        Auth::login($user, $request->boolean('remember'));
        $request->session()->regenerate();

        return redirect()->intended(route('admin.dashboard'));
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login');
    }

    public function showForgotPassword(): Response
    {
        return Inertia::render('Admin/ForgotPassword');
    }

    public function sendResetLink(Request $request): RedirectResponse
    {
        $request->validate(['email' => ['required', 'email']]);

        MailConfigurator::applyFromSettings();

        $status = Password::sendResetLink($request->only('email'));

        return back()->with('success', __($status));
    }

    public function showResetPassword(Request $request, string $token): Response
    {
        return Inertia::render('Admin/ResetPassword', [
            'token' => $token,
            'email' => $request->query('email', ''),
        ]);
    }

    public function resetPassword(Request $request): RedirectResponse
    {
        $request->validate([
            'token' => ['required'],
            'email' => ['required', 'email'],
            'password' => ['required', 'min:8', 'confirmed'],
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function (User $user, string $password) {
                $user->forceFill(['password' => Hash::make($password)])->save();
            }
        );

        if ($status === Password::PASSWORD_RESET) {
            return redirect()->route('admin.login')->with('success', __($status));
        }

        return back()->withErrors(['email' => [__($status)]]);
    }
}
