<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\CriarJogadorRequest;
use App\Services\JogadorService;

class JogadorController extends Controller
{
    public function __construct(protected JogadorService $jogadorService)
    {
    }

    public function store(CriarJogadorRequest $request)
    {
        $jogador = $this->jogadorService->iniciarOuReiniciar($request->validated());

        return response()->json([
            'id' => $jogador->id,
            'nome' => $jogador->nome,
            'email' => $jogador->email,
            'telefone' => $jogador->telefone,
            'pontuacao' => $jogador->pontuacao,
            'tentativas' => $jogador->tentativas,
            'tentativas_restantes' => max(0, 3 - $jogador->tentativas),
            'pode_tentar_novamente' => $jogador->tentativas < 3,
        ], 201);
    }
}
