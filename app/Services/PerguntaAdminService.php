<?php

namespace App\Services;

use App\Models\Pergunta;
use Illuminate\Support\Facades\DB;

class PerguntaAdminService
{
    public function criar(array $dados): Pergunta
    {
        return DB::transaction(function () use ($dados) {
            $pergunta = Pergunta::query()->create([
                'pergunta' => $dados['pergunta'],
            ]);

            foreach ($dados['alternativas'] as $indice => $alternativa) {
                $pergunta->alternativas()->create([
                    'texto' => $alternativa['texto'],
                    'correta' => $indice === (int) $dados['alternativa_correta'],
                ]);
            }

            return $pergunta->load('alternativas');
        });
    }

    public function atualizar(Pergunta $pergunta, array $dados): Pergunta
    {
        return DB::transaction(function () use ($pergunta, $dados) {
            $pergunta->update([
                'pergunta' => $dados['pergunta'],
            ]);

            foreach ($pergunta->alternativas()->orderBy('id')->get() as $indice => $alternativa) {
                $alternativa->update([
                    'texto' => $dados['alternativas'][$indice]['texto'],
                    'correta' => $indice === (int) $dados['alternativa_correta'],
                ]);
            }

            return $pergunta->load('alternativas');
        });
    }

    public function excluir(Pergunta $pergunta): void
    {
        DB::transaction(function () use ($pergunta) {
            $pergunta->delete();
        });
    }
}
