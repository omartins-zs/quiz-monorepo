<?php

namespace App\Services;

class PontuacaoService
{
    public function calcular(bool $correta, int $tempoRespostaSegundos): int
    {
        if (! $correta) {
            return 0;
        }

        $bonusVelocidade = max(0, 30 - min($tempoRespostaSegundos, 30));

        return 100 + $bonusVelocidade;
    }
}
