<?php

use App\Http\Controllers\Admin\PerguntaAdminPageController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'quiz/entry')->name('home');
Route::inertia('/perguntas', 'quiz/question')->name('quiz.question');
Route::inertia('/ranking', 'quiz/ranking')->name('quiz.ranking');
Route::get('/admin/perguntas', [PerguntaAdminPageController::class, 'index'])->name('quiz.admin.questions');
