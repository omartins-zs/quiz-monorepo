<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pergunta;

class PerguntaController extends Controller
{
    public function index()
    {
        $perguntas = Pergunta::query()
            ->inRandomOrder()
            ->with(['alternativas' => fn ($query) => $query
                ->select(['id', 'pergunta_id', 'texto'])
                ->inRandomOrder()])
            ->get(['id', 'pergunta']);

        return response()->json($perguntas);
    }
}
