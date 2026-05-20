<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class AdminAuthController extends Controller
{
    public function create()
    {
        if (session('quiz_admin_authenticated')) {
            return redirect()->route('quiz.admin.questions');
        }

        return Inertia::render('quiz/admin-login', [
            'credenciaisTeste' => [
                'email' => (string) config('quiz-admin.email'),
                'password' => (string) config('quiz-admin.password'),
            ],
        ]);
    }

    public function store(Request $request)
    {
        $limiterKey = 'quiz-admin-login:'.$request->ip();

        if (RateLimiter::tooManyAttempts($limiterKey, 5)) {
            return back()->withErrors([
                'email' => 'Muitas tentativas. Aguarde um minuto e tente novamente.',
            ])->onlyInput('email');
        }

        $validator = Validator::make(
            $request->all(),
            [
                'email' => ['required', 'email'],
                'password' => ['required', 'string'],
            ],
            [
                'email.required' => 'Informe o e-mail do administrador.',
                'email.email' => 'Informe um e-mail valido.',
                'password.required' => 'Informe a senha do administrador.',
            ],
        );

        if ($validator->fails()) {
            RateLimiter::hit($limiterKey, 60);

            return back()->withErrors($validator)->onlyInput('email');
        }

        if (
            $request->string('email')->lower()->value() !== mb_strtolower((string) config('quiz-admin.email'))
            || $request->string('password')->value() !== config('quiz-admin.password')
        ) {
            RateLimiter::hit($limiterKey, 60);

            return back()->withErrors([
                'email' => 'Credenciais administrativas invalidas.',
            ])->onlyInput('email');
        }

        RateLimiter::clear($limiterKey);
        $request->session()->put('quiz_admin_authenticated', true);

        return redirect()->route('quiz.admin.questions');
    }

    public function destroy(Request $request)
    {
        $request->session()->forget('quiz_admin_authenticated');

        return redirect()->route('quiz.admin.login');
    }
}
