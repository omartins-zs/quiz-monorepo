<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pergunta;
use Illuminate\Http\Request;

class PerguntaController extends Controller
{
    public function index(Request $request)
    {
        $perguntas = Pergunta::query()
            ->when($request->integer('jogador_id'), function ($query, $jogadorId) {
                $query->whereDoesntHave('respostas', fn ($respostas) => $respostas->where('jogador_id', $jogadorId));
            })
            ->inRandomOrder()
            ->with(['alternativas' => fn ($query) => $query
                ->select(['id', 'pergunta_id', 'texto'])
                ->inRandomOrder()])
            ->get(['id', 'pergunta']);

        return response()->json($perguntas);
    }
}
