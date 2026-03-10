<?php

namespace App\Events;

use App\Models\Resposta;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class RespostaRegistrada
{
    use Dispatchable;
    use SerializesModels;

    public function __construct(public Resposta $resposta)
    {
    }
}
