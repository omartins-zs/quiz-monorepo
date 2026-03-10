<?php

use App\Http\Controllers\Api\JogadorController;
use App\Http\Controllers\Api\PerguntaController;
use App\Http\Controllers\Api\RankingController;
use App\Http\Controllers\Api\RespostaController;
use Illuminate\Support\Facades\Route;

Route::get('perguntas', [PerguntaController::class, 'index']);
Route::get('perguntas/{pergunta}', [PerguntaController::class, 'show']);
Route::get('ranking', [RankingController::class, 'index']);
Route::post('jogadores', [JogadorController::class, 'store']);
Route::post('responder', [RespostaController::class, 'store']);
