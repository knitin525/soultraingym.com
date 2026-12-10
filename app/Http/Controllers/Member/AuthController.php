<?php

namespace App\Http\Controllers\Member;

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
    public function showLogin(): Response|RedirectResponse
    {
        if (Auth::check() && Auth::user()->isMember()) {
            return redirect()->route('member.dashboard');
        }

        return Inertia::render('Member/Login');
    }

    public function login(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'login' => ['required', 'string'],
            'password' => ['required', 'string'],
        ]);

        $login = trim($validated['login']);
        $loginLower = mb_strtolower($login);

        $user = User::query()
            ->where('is_active', true)
            ->where(function ($q) {
                $q->where('role', 'member')->orWhereHas('member');
            })
            ->where(function ($q) use ($login, $loginLower) {
                $q->whereRaw('LOWER(email) = ?', [$loginLower])
                    ->orWhere('phone', $login)
                    ->orWhereHas('member', function ($mq) use ($login, $loginLower) {
                        $mq->where('phone', $login)
                            ->orWhereRaw('LOWER(email) = ?', [$loginLower]);
                    });
            })
            ->first();

        if (!$user || !$user->is_active || !Hash::check($validated['password'], $user->password)) {
            return back()->withErrors([
                'login' => 'Invalid member login credentials. Contact the Soul Train front desk if you need portal access.',
            ])->onlyInput('login');
        }

        Auth::login($user, $request->boolean('remember'));
        $request->session()->regenerate();

        return redirect()->intended(route('member.dashboard'));
    }

    public function logout(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('member.login');
    }

    public function showForgotPassword(): Response
    {
        return Inertia::render('Member/ForgotPassword');
    }

    public function sendResetLink(Request $request): RedirectResponse
    {
        $request->validate(['email' => ['required', 'email']]);
        MailConfigurator::applyFromSettings();
        $status = Password::sendResetLink($request->only('email'));

        return back()->with('success', __($status));
    }
}
