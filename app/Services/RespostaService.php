<?php

namespace App\Services;

use App\Events\RankingAtualizado;
use App\Models\Alternativa;
use App\Models\Jogador;
use App\Models\Pergunta;
use App\Models\Resposta;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class RespostaService
{
    public function __construct(
        protected PontuacaoService $pontuacaoService,
        protected RankingService $rankingService,
    ) {
    }

    public function responder(array $dados): array
    {
        return DB::transaction(function () use ($dados) {
            $jogador = Jogador::query()->find($dados['jogador_id']);

            if (! $jogador) {
                throw ValidationException::withMessages([
                    'jogador_id' => 'Seu cadastro nao foi encontrado. Entre novamente no quiz.',
                ]);
            }

            if ($jogador->status !== 'em_andamento') {
                throw ValidationException::withMessages([
                    'jogador_id' => 'Sua tentativa atual nao esta mais ativa. Inicie novamente pela tela inicial.',
                ]);
            }

            if (Resposta::query()->where('jogador_id', $jogador->id)->where('pergunta_id', $dados['pergunta_id'])->exists()) {
                throw ValidationException::withMessages([
                    'pergunta_id' => 'Voce ja respondeu esta pergunta.',
                ]);
            }

            $alternativa = Alternativa::query()
                ->where('pergunta_id', $dados['pergunta_id'])
                ->findOrFail($dados['alternativa_id']);

            $correta = $alternativa->correta;
            $tempoRespostaSegundos = (int) $dados['tempo_resposta_segundos'];
            $pontos = $this->pontuacaoService->calcular($correta, $tempoRespostaSegundos);

            Resposta::query()->create([
                'jogador_id' => $jogador->id,
                'pergunta_id' => $dados['pergunta_id'],
                'alternativa_id' => $alternativa->id,
                'correta' => $correta,
                'tempo_resposta_segundos' => $tempoRespostaSegundos,
                'pontos' => $pontos,
            ]);

            $respostasRegistradas = $jogador->respostas()->count();
            $totalPerguntas = Pergunta::query()->count();

            $quizFinalizado = $respostasRegistradas >= $totalPerguntas;

            if ($quizFinalizado) {
                $inicio = $jogador->tentativa_iniciada_em ?? Carbon::now();
                $pontuacaoFinal = (int) $jogador->respostas()->sum('pontos');
                $tempoTotal = max(0, Carbon::now()->diffInSeconds($inicio));

                $jogador->update([
                    'status' => 'finalizado',
                    'pontuacao' => $pontuacaoFinal,
                    'tempo_total_segundos' => $tempoTotal,
                    'tentativa_finalizada_em' => now(),
                ]);
            }

            $jogador->refresh();

            $mensagem = $correta
                ? "Resposta correta! +{$pontos} ponto nesta pergunta."
                : 'Resposta registrada. Voce nao pontuou nesta pergunta.';

            $ranking = [];

            if ($quizFinalizado) {
                $ranking = $this->rankingService->obter();
                $mensagem = 'Quiz finalizado com sucesso. Seu placar ja entrou no ranking.';

                try {
                    broadcast(new RankingAtualizado($ranking));
                } catch (\Throwable $exception) {
                    Log::warning('Falha ao transmitir ranking em tempo real.', [
                        'message' => $exception->getMessage(),
                    ]);

                    $mensagem .= ' O ranking ao vivo esta temporariamente indisponivel.';
                }
            }

            return [
                'correta' => $correta,
                'pontos' => $pontos,
                'mensagem' => $mensagem,
                'ranking' => $ranking,
                'finalizado' => $quizFinalizado,
                'jogador' => [
                    'id' => $jogador->id,
                    'nome' => $jogador->nome,
                    'email' => $jogador->email,
                    'telefone' => $jogador->telefone,
                    'status' => $jogador->status,
                    'pontuacao' => $jogador->pontuacao,
                    'acertos' => $jogador->pontuacao,
                    'total_perguntas' => $totalPerguntas,
                    'tentativas' => $jogador->tentativas,
                    'tentativas_restantes' => max(0, 3 - $jogador->tentativas),
                    'pode_tentar_novamente' => $jogador->tentativas < 3,
                    'tempo_total_segundos' => $jogador->tempo_total_segundos,
                ],
            ];
        });
    }
}
