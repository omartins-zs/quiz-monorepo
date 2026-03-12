<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\CriarJogadorRequest;
use App\Models\Pergunta;
use App\Services\JogadorService;

class JogadorController extends Controller
{
    public function __construct(protected JogadorService $jogadorService)
    {
    }

    public function store(CriarJogadorRequest $request)
    {
        $jogador = $this->jogadorService->iniciarOuReiniciar($request->validated());

        return response()->json($this->formatarJogador($jogador), 201);
    }

    public function desistir()
    {
        $jogadorId = request()->integer('jogador_id');
        $jogador = $this->jogadorService->desistir($jogadorId);

        if (! $jogador) {
            return response()->json([
                'mensagem' => 'Nao encontramos a tentativa ativa para encerrar.',
            ], 404);
        }

        return response()->json([
            'mensagem' => 'Sua tentativa foi encerrada. Voce pode iniciar novamente pela tela inicial, se ainda tiver tentativas disponiveis.',
            'jogador' => $this->formatarJogador($jogador),
        ]);
    }

    protected function formatarJogador($jogador): array
    {
        $totalPerguntas = Pergunta::query()->count();

        return [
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
            'melhor_pontuacao' => $jogador->melhor_pontuacao,
            'melhor_tempo_total_segundos' => $jogador->melhor_tempo_total_segundos,
        ];
    }
}
