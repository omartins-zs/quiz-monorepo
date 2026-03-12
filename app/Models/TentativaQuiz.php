<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TentativaQuiz extends Model
{
    protected $table = 'tentativas_quiz';

    protected $fillable = [
        'jogador_id',
        'numero_tentativa',
        'status',
        'pontuacao',
        'tempo_total_segundos',
        'iniciada_em',
        'finalizada_em',
        'desistiu_em',
    ];

    protected $casts = [
        'iniciada_em' => 'datetime',
        'finalizada_em' => 'datetime',
        'desistiu_em' => 'datetime',
    ];

    public function jogador(): BelongsTo
    {
        return $this->belongsTo(Jogador::class, 'jogador_id');
    }

    public function respostas(): HasMany
    {
        return $this->hasMany(Resposta::class, 'tentativa_quiz_id');
    }
}
