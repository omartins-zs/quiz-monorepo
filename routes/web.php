<?php

use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\PerguntaAdminPageController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'quiz/entry')->name('home');
Route::inertia('/perguntas', 'quiz/question')->name('quiz.question');
Route::inertia('/ranking', 'quiz/ranking')->name('quiz.ranking');
Route::get('/admin/login', [AdminAuthController::class, 'create'])->name('quiz.admin.login');
Route::post('/admin/login', [AdminAuthController::class, 'store'])->name('quiz.admin.login.store');
Route::post('/admin/logout', [AdminAuthController::class, 'destroy'])->name('quiz.admin.logout');
Route::middleware('quiz.admin')->group(function () {
    Route::get('/admin/perguntas', [PerguntaAdminPageController::class, 'index'])->name('quiz.admin.questions');
});
