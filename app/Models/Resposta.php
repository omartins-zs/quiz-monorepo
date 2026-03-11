<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Resposta extends Model
{
    protected $table = 'respostas';

    protected $fillable = [
        'jogador_id',
        'pergunta_id',
        'alternativa_id',
        'correta',
        'tempo_resposta_segundos',
        'pontos',
    ];

    protected $casts = [
        'correta' => 'boolean',
    ];
}
