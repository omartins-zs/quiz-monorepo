<?php

namespace App\Services;

use App\Models\Jogador;

class RankingService
{
    public function obter(): array
    {
        return Jogador::query()
            ->orderByDesc('pontuacao')
            ->orderBy('created_at')
            ->get(['id', 'nome', 'apelido', 'pontuacao'])
            ->map(fn (Jogador $jogador) => [
                'id' => $jogador->id,
                'nome' => $jogador->apelido ?: $jogador->nome,
                'pontos' => $jogador->pontuacao,
            ])
            ->all();
    }
}
