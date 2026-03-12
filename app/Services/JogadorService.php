<?php

namespace App\Services;

use App\Models\Jogador;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class JogadorService
{
    public function iniciarOuReiniciar(array $dados): Jogador
    {
        return DB::transaction(function () use ($dados) {
            $jogador = Jogador::query()->where('email', $dados['email'])->first();

            if (! $jogador) {
                return Jogador::query()->create([
                    'nome' => $dados['nome'],
                    'email' => $dados['email'],
                    'telefone' => $dados['telefone'],
                    'status' => 'em_andamento',
                    'pontuacao' => 0,
                    'tentativas' => 1,
                    'tempo_total_segundos' => 0,
                    'tentativa_iniciada_em' => now(),
                ]);
            }

            if ($jogador->tentativas >= 3) {
                throw ValidationException::withMessages([
                    'email' => 'Voce ja atingiu o limite de 3 tentativas com este e-mail.',
                ]);
            }

            $jogador->respostas()->delete();

            $jogador->update([
                'nome' => $dados['nome'],
                'telefone' => $dados['telefone'],
                'status' => 'em_andamento',
                'pontuacao' => 0,
                'tentativas' => $jogador->tentativas + 1,
                'tempo_total_segundos' => 0,
                'tentativa_iniciada_em' => now(),
                'tentativa_finalizada_em' => null,
                'desistiu_em' => null,
            ]);

            return $jogador->refresh();
        });
    }

    public function desistir(int $jogadorId): ?Jogador
    {
        return DB::transaction(function () use ($jogadorId) {
            $jogador = Jogador::query()->find($jogadorId);

            if (! $jogador || $jogador->status !== 'em_andamento') {
                return $jogador;
            }

            $inicio = $jogador->tentativa_iniciada_em ?? Carbon::now();

            $jogador->update([
                'status' => 'desistiu',
                'pontuacao' => 0,
                'tempo_total_segundos' => max(1, Carbon::now()->diffInSeconds($inicio)),
                'desistiu_em' => now(),
                'tentativa_finalizada_em' => now(),
            ]);

            return $jogador->refresh();
        });
    }
}
