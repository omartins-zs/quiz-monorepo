<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AuthenticateRankingRequest
{
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        abort_unless(
            $token && hash_equals((string) env('RANKING_WS_TOKEN'), $token),
            401,
            'Unauthorized.'
        );

        return $next($request);
    }
}
