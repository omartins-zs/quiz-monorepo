<?php

namespace App\Services;

use App\Models\Jogador;
use App\Models\TentativaQuiz;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class JogadorService
{
    public function iniciarOuReiniciar(array $dados): Jogador
    {
        return DB::transaction(function () use ($dados) {
            $jogador = Jogador::query()->where('email', $dados['email'])->first();

            if (! $jogador) {
                $jogador = Jogador::query()->create([
                    'nome' => $dados['nome'],
                    'email' => $dados['email'],
                    'telefone' => $dados['telefone'],
                    'status' => 'em_andamento',
                    'pontuacao' => 0,
                    'melhor_pontuacao' => 0,
                    'tentativas' => 1,
                    'tempo_total_segundos' => 0,
                    'melhor_tempo_total_segundos' => null,
                    'tentativa_iniciada_em' => now(),
                ]);

                $this->criarTentativa($jogador, 1);

                return $jogador->refresh();
            }

            if ($jogador->tentativas >= 3) {
                throw ValidationException::withMessages([
                    'email' => 'Voce ja atingiu o limite de 3 tentativas com este e-mail.',
                ]);
            }
            $numeroTentativa = $jogador->tentativas + 1;

            $jogador->update([
                'nome' => $dados['nome'],
                'telefone' => $dados['telefone'],
                'status' => 'em_andamento',
                'pontuacao' => 0,
                'tentativas' => $numeroTentativa,
                'tempo_total_segundos' => 0,
                'tentativa_iniciada_em' => now(),
                'tentativa_finalizada_em' => null,
                'desistiu_em' => null,
            ]);

            $this->criarTentativa($jogador, $numeroTentativa);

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

            $tentativa = $this->obterTentativaAtiva($jogador);

            $jogador->update([
                'status' => 'desistiu',
                'pontuacao' => 0,
                'tempo_total_segundos' => 0,
                'desistiu_em' => now(),
                'tentativa_finalizada_em' => now(),
            ]);

            if ($tentativa) {
                $tentativa->update([
                    'status' => 'desistiu',
                    'pontuacao' => 0,
                    'tempo_total_segundos' => 0,
                    'desistiu_em' => now(),
                    'finalizada_em' => now(),
                ]);
            }

            return $jogador->refresh();
        });
    }

    public function obterTentativaAtiva(Jogador $jogador): ?TentativaQuiz
    {
        return $jogador->tentativasQuiz()
            ->where('status', 'em_andamento')
            ->latest('id')
            ->first();
    }

    protected function criarTentativa(Jogador $jogador, int $numeroTentativa): TentativaQuiz
    {
        return $jogador->tentativasQuiz()->create([
            'numero_tentativa' => $numeroTentativa,
            'status' => 'em_andamento',
            'pontuacao' => 0,
            'tempo_total_segundos' => 0,
            'iniciada_em' => now(),
        ]);
    }
}
