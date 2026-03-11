<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CriarJogadorRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nome' => ['required', 'string', 'max:120'],
            'apelido' => ['nullable', 'string', 'max:120'],
        ];
    }

    public function messages(): array
    {
        return [
            'nome.required' => 'Informe seu nome para entrar no quiz.',
            'nome.max' => 'O nome deve ter no maximo 120 caracteres.',
            'apelido.max' => 'O apelido deve ter no maximo 120 caracteres.',
        ];
    }
}
