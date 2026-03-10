<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ResponderPerguntaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'jogador_id' => ['required', 'integer', 'exists:jogadores,id'],
            'pergunta_id' => ['required', 'integer', 'exists:perguntas,id'],
            'alternativa_id' => ['required', 'integer', 'exists:alternativas,id'],
        ];
    }
}
