<?php

namespace App\Services;

use App\Events\RespostaRegistrada;
use App\Models\Alternativa;
use App\Models\Jogador;
use App\Models\Resposta;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class RespostaService
{
    public function __construct(
        protected PontuacaoService $pontuacaoService,
        protected RankingNotifierService $rankingNotifierService,
    ) {
    }

    public function responder(array $dados): array
    {
        return DB::transaction(function () use ($dados) {
            $jogador = Jogador::query()->findOrFail($dados['jogador_id']);

            if (Resposta::query()->where('jogador_id', $jogador->id)->where('pergunta_id', $dados['pergunta_id'])->exists()) {
                throw ValidationException::withMessages([
                    'pergunta_id' => 'Jogador ja respondeu esta pergunta.',
                ]);
            }

            $alternativa = Alternativa::query()
                ->where('pergunta_id', $dados['pergunta_id'])
                ->findOrFail($dados['alternativa_id']);

            $correta = $alternativa->correta;
            $pontos = $this->pontuacaoService->calcular($correta);

            $resposta = Resposta::query()->create([
                'jogador_id' => $jogador->id,
                'pergunta_id' => $dados['pergunta_id'],
                'alternativa_id' => $alternativa->id,
                'correta' => $correta,
            ]);

            if ($pontos > 0) {
                $jogador->increment('pontuacao', $pontos);
            }

            event(new RespostaRegistrada($resposta));
            $this->rankingNotifierService->atualizar();

            return [
                'correta' => $correta,
                'pontos' => $pontos,
                'mensagem' => $correta ? 'Resposta correta.' : 'Resposta registrada.',
            ];
        });
    }
}
