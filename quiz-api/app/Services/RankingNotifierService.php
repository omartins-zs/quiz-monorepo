<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class RankingNotifierService
{
    public function atualizar(): void
    {
        Http::acceptJson()
            ->withToken((string) env('RANKING_WS_TOKEN'))
            ->post(rtrim((string) env('RANKING_WS_URL'), '/').'/internal/ranking/atualizar')
            ->throw();
    }
}
