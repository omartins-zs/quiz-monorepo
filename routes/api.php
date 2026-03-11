<?php

use App\Http\Controllers\Api\AdminPerguntaController;
use App\Http\Controllers\Api\JogadorController;
use App\Http\Controllers\Api\PerguntaController;
use App\Http\Controllers\Api\RankingController;
use App\Http\Controllers\Api\RespostaController;
use Illuminate\Support\Facades\Route;

Route::middleware('quiz.admin')->group(function () {
    Route::post('/admin/perguntas', [AdminPerguntaController::class, 'store']);
    Route::put('/admin/perguntas/{pergunta}', [AdminPerguntaController::class, 'update']);
    Route::delete('/admin/perguntas/{pergunta}', [AdminPerguntaController::class, 'destroy']);
});
Route::get('/perguntas', [PerguntaController::class, 'index']);
Route::get('/ranking', [RankingController::class, 'index']);
Route::post('/jogadores', [JogadorController::class, 'store']);
Route::post('/desistir', [JogadorController::class, 'desistir']);
Route::post('/responder', [RespostaController::class, 'store']);
