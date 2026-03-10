<?php

namespace App\Providers;

use App\Http\Middleware\AuthenticateRankingRequest;
use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Route;

class RouteServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        app('router')->aliasMiddleware('auth.ranking', AuthenticateRankingRequest::class);

        $this->routes(function () {
            Route::middleware('api')->group(base_path('routes/api.php'));
            Route::middleware('api')->group(base_path('routes/channels.php'));
        });
    }
}
