<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class RankingAtualizado implements ShouldBroadcastNow
{
    use Dispatchable;
    use InteractsWithSockets;
    use SerializesModels;

    public function __construct(public array $ranking)
    {
    }

    public function broadcastOn(): array
    {
        return [new Channel('quiz-ranking')];
    }

    public function broadcastAs(): string
    {
        return 'RankingAtualizado';
    }
}
