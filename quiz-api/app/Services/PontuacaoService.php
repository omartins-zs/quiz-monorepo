<?php

namespace App\Services;

class PontuacaoService
{
    public function calcular(bool $correta): int
    {
        return $correta ? 10 : 0;
    }
}
