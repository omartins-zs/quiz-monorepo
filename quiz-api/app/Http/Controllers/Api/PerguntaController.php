<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pergunta;

class PerguntaController extends Controller
{
    public function index()
    {
        return Pergunta::query()->with('alternativas')->get();
    }

    public function show(Pergunta $pergunta)
    {
        return $pergunta->load('alternativas');
    }
}
