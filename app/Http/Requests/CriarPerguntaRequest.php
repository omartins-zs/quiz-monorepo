<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CriarPerguntaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'pergunta' => ['required', 'string', 'max:500'],
            'alternativas' => ['required', 'array', 'size:4'],
            'alternativas.*.texto' => ['required', 'string', 'max:255'],
            'alternativa_correta' => ['required', 'integer', 'min:0', 'max:3'],
        ];
    }

    public function messages(): array
    {
        return [
            'pergunta.required' => 'Informe o texto da pergunta.',
            'pergunta.max' => 'A pergunta deve ter no maximo 500 caracteres.',
            'alternativas.required' => 'Cadastre as 4 alternativas da pergunta.',
            'alternativas.array' => 'As alternativas precisam estar em formato de lista.',
            'alternativas.size' => 'A pergunta precisa ter exatamente 4 alternativas.',
            'alternativas.*.texto.required' => 'Preencha o texto de todas as alternativas.',
            'alternativas.*.texto.max' => 'Cada alternativa deve ter no maximo 255 caracteres.',
            'alternativa_correta.required' => 'Selecione qual alternativa e a correta.',
            'alternativa_correta.integer' => 'A alternativa correta informada e invalida.',
            'alternativa_correta.min' => 'A alternativa correta informada e invalida.',
            'alternativa_correta.max' => 'A alternativa correta informada e invalida.',
        ];
    }
}
