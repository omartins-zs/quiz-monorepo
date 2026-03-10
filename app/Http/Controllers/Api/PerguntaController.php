<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pergunta;

class PerguntaController extends Controller
{
    public function index()
    {
        return response()->json(
            Pergunta::query()->with('alternativas')->get()
        );
    }
}
