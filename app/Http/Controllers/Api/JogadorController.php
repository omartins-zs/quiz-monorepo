<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\CriarJogadorRequest;
use App\Models\Jogador;

class JogadorController extends Controller
{
    public function store(CriarJogadorRequest $request)
    {
        return response()->json(
            Jogador::query()->create($request->validated()),
            201
        );
    }
}
