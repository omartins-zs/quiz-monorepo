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
}
