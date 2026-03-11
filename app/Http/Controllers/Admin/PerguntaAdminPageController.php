<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Pergunta;
use Inertia\Inertia;

class PerguntaAdminPageController extends Controller
{
    public function index()
    {
        return Inertia::render('quiz/admin', [
            'perguntas' => Pergunta::query()
                ->latest('id')
                ->with('alternativas')
                ->get()
                ->map(fn (Pergunta $pergunta) => [
                    'id' => $pergunta->id,
                    'pergunta' => $pergunta->pergunta,
                    'alternativas' => $pergunta->alternativas->map(fn ($alternativa) => [
                        'id' => $alternativa->id,
                        'texto' => $alternativa->texto,
                        'correta' => $alternativa->correta,
                    ])->all(),
                ])
                ->all(),
        ]);
    }
}
