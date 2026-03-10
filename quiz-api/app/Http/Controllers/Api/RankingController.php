<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Jogador;

class RankingController extends Controller
{
    public function index()
    {
        return Jogador::query()
            ->select(['id', 'nome', 'apelido', 'pontuacao'])
            ->orderByDesc('pontuacao')
            ->orderBy('created_at')
            ->get()
            ->map(fn (Jogador $jogador) => [
                'id' => $jogador->id,
                'nome' => $jogador->apelido ?: $jogador->nome,
                'pontos' => $jogador->pontuacao,
            ]);
    }
}
