<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class EnsureAdminAuthenticated
{
    public function handle(Request $request, Closure $next)
    {
        if (! $request->session()->get('quiz_admin_authenticated', false)) {
            return redirect()->route('quiz.admin.login');
        }

        return $next($request);
    }
}
