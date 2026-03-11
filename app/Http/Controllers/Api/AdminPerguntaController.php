<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\CriarPerguntaRequest;
use App\Models\Pergunta;
use App\Services\PerguntaAdminService;

class AdminPerguntaController extends Controller
{
    public function __construct(protected PerguntaAdminService $perguntaAdminService)
    {
    }

    public function store(CriarPerguntaRequest $request)
    {
        $pergunta = $this->perguntaAdminService->criar($request->validated());

        return response()->json([
            'mensagem' => 'Pergunta cadastrada com sucesso.',
            'pergunta' => [
                'id' => $pergunta->id,
                'pergunta' => $pergunta->pergunta,
                'alternativas' => $pergunta->alternativas->map(fn ($alternativa) => [
                    'id' => $alternativa->id,
                    'texto' => $alternativa->texto,
                    'correta' => $alternativa->correta,
                ])->all(),
            ],
        ], 201);
    }

    public function update(CriarPerguntaRequest $request, Pergunta $pergunta)
    {
        $pergunta = $this->perguntaAdminService->atualizar($pergunta, $request->validated());

        return response()->json([
            'mensagem' => 'Pergunta atualizada com sucesso.',
            'pergunta' => [
                'id' => $pergunta->id,
                'pergunta' => $pergunta->pergunta,
                'alternativas' => $pergunta->alternativas->map(fn ($alternativa) => [
                    'id' => $alternativa->id,
                    'texto' => $alternativa->texto,
                    'correta' => $alternativa->correta,
                ])->all(),
            ],
        ]);
    }

    public function destroy(Pergunta $pergunta)
    {
        $this->perguntaAdminService->excluir($pergunta);

        return response()->json([
            'mensagem' => 'Pergunta excluida com sucesso.',
        ]);
    }
}
