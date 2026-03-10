<?php

namespace App\Services;

use App\Models\Jogador;

class RankingService
{
    public function obterRanking(): array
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
            ])
            ->all();
    }
}
