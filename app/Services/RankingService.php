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
            ->where('status', 'finalizado')
            ->orderByDesc('pontuacao')
            ->orderBy('tempo_total_segundos')
            ->orderBy('tentativa_finalizada_em')
            ->get(['id', 'nome', 'pontuacao', 'tempo_total_segundos'])
            ->map(fn (Jogador $jogador) => [
                'id' => $jogador->id,
                'nome' => $jogador->nome,
                'pontos' => $jogador->pontuacao,
                'acertos' => $jogador->pontuacao,
                'total_perguntas' => $totalPerguntas,
                'tempo_total_segundos' => $jogador->tempo_total_segundos,
            ])
            ->all();
    }
}
