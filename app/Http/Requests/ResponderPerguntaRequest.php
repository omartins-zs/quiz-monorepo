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
            'tempo_resposta_segundos' => ['required', 'integer', 'min:0', 'max:3600'],
            'tempo_tentativa_segundos' => ['required', 'integer', 'min:0', 'max:7200'],
        ];
    }

    public function messages(): array
    {
        return [
            'jogador_id.required' => 'Nao encontramos seu cadastro. Entre novamente no quiz.',
            'jogador_id.exists' => 'Seu cadastro nao foi encontrado. Entre novamente no quiz.',
            'pergunta_id.required' => 'A pergunta informada e obrigatoria.',
            'pergunta_id.exists' => 'A pergunta selecionada nao foi encontrada.',
            'alternativa_id.required' => 'Escolha uma alternativa para responder.',
            'alternativa_id.exists' => 'A alternativa selecionada nao foi encontrada.',
            'tempo_resposta_segundos.required' => 'O tempo de resposta e obrigatorio.',
            'tempo_resposta_segundos.integer' => 'O tempo de resposta precisa ser numerico.',
            'tempo_tentativa_segundos.required' => 'O tempo total da tentativa e obrigatorio.',
            'tempo_tentativa_segundos.integer' => 'O tempo total da tentativa precisa ser numerico.',
        ];
    }
}
