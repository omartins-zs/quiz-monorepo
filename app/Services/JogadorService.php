<?php

namespace App\Services;

use App\Models\Jogador;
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
                    'pontuacao' => 0,
                    'tentativas' => 1,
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
                'pontuacao' => 0,
                'tentativas' => $jogador->tentativas + 1,
            ]);

            return $jogador->refresh();
        });
    }
}
