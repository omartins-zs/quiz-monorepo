<?php

namespace App\Services;

use App\Models\Jogador;
use App\Models\Pergunta;

class RankingService
{
    public function obter(): array
    {
        $totalPerguntas = Pergunta::query()->count();

        return Jogador::query()
            ->whereNotNull('melhor_tempo_total_segundos')
            ->orderByDesc('melhor_pontuacao')
            ->orderBy('melhor_tempo_total_segundos')
            ->orderBy('updated_at')
            ->get(['id', 'nome', 'melhor_pontuacao', 'melhor_tempo_total_segundos'])
            ->map(fn (Jogador $jogador) => [
                'id' => $jogador->id,
                'nome' => $jogador->nome,
                'pontos' => $jogador->melhor_pontuacao,
                'acertos' => $jogador->melhor_pontuacao,
                'total_perguntas' => $totalPerguntas,
                'tempo_total_segundos' => $jogador->melhor_tempo_total_segundos ?? 0,
            ])
            ->all();
    }
}
