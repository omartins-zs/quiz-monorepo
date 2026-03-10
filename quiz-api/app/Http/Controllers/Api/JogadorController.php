<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\CriarJogadorRequest;
use App\Models\Jogador;

class JogadorController extends Controller
{
    public function store(CriarJogadorRequest $request)
    {
        $jogador = Jogador::query()->create($request->validated());

        return response()->json($jogador, 201);
    }
}
