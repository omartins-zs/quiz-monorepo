<?php

use App\Http\Controllers\Internal\RankingController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth.ranking')->group(function () {
    Route::post('internal/ranking/atualizar', [RankingController::class, 'atualizar']);
});
