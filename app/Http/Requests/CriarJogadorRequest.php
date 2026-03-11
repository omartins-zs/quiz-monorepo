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
            'email' => ['required', 'email', 'max:150', 'unique:jogadores,email'],
            'telefone' => ['required', 'string', 'min:14', 'max:20'],
        ];
    }

    public function messages(): array
    {
        return [
            'nome.required' => 'Informe seu nome para entrar no quiz.',
            'nome.max' => 'O nome deve ter no maximo 120 caracteres.',
            'email.required' => 'Informe seu e-mail para entrar no quiz.',
            'email.email' => 'Informe um e-mail valido.',
            'email.max' => 'O e-mail deve ter no maximo 150 caracteres.',
            'email.unique' => 'Este e-mail ja foi usado neste quiz.',
            'telefone.required' => 'Informe seu telefone para entrar no quiz.',
            'telefone.min' => 'Informe um telefone valido com DDD.',
            'telefone.max' => 'O telefone deve ter no maximo 20 caracteres.',
        ];
    }
}
