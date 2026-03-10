<?php

namespace App\Http\Controllers\Internal;

use App\Events\RankingAtualizado;
use App\Events\RespostaCorretaRegistrada;
use App\Http\Controllers\Controller;
use App\Services\RankingService;

class RankingController extends Controller
{
    public function __construct(protected RankingService $rankingService)
    {
    }

    public function atualizar()
    {
        $ranking = $this->rankingService->obterRanking();

        broadcast(new RespostaCorretaRegistrada($ranking));
        broadcast(new RankingAtualizado($ranking));

        return response()->json([
            'status' => 'ok',
            'ranking' => $ranking,
        ]);
    }
}
