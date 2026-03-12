<?php

namespace App\Services;

class PontuacaoService
{
    public function calcular(bool $correta, int $tempoRespostaSegundos): int
    {
        return $correta ? 1 : 0;
    }
}
