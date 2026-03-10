<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Resposta extends Model
{
    protected $table = 'respostas';

    protected $fillable = [
        'jogador_id',
        'pergunta_id',
        'alternativa_id',
        'correta',
    ];

    protected $casts = [
        'correta' => 'boolean',
    ];

    public function jogador(): BelongsTo
    {
        return $this->belongsTo(Jogador::class, 'jogador_id');
    }

    public function pergunta(): BelongsTo
    {
        return $this->belongsTo(Pergunta::class, 'pergunta_id');
    }
}
