<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ResponderPerguntaRequest;
use App\Services\RespostaService;

class RespostaController extends Controller
{
    public function __construct(protected RespostaService $respostaService)
    {
    }

    public function store(ResponderPerguntaRequest $request)
    {
        return response()->json(
            $this->respostaService->responder($request->validated()),
            201
        );
    }
}
