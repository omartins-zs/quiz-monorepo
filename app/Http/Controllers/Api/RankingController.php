<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\RankingService;

class RankingController extends Controller
{
    public function __construct(protected RankingService $rankingService)
    {
    }

    public function index()
    {
        return response()->json($this->rankingService->obter());
    }
}
