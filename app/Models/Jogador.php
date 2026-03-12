<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Jogador extends Model
{
    protected $table = 'jogadores';

    protected $fillable = [
        'nome',
        'email',
        'telefone',
        'status',
        'pontuacao',
        'melhor_pontuacao',
        'tentativas',
        'tempo_total_segundos',
        'melhor_tempo_total_segundos',
        'tentativa_iniciada_em',
        'tentativa_finalizada_em',
        'desistiu_em',
    ];

    protected $casts = [
        'tentativa_iniciada_em' => 'datetime',
        'tentativa_finalizada_em' => 'datetime',
        'desistiu_em' => 'datetime',
    ];

    public function respostas(): HasMany
    {
        return $this->hasMany(Resposta::class, 'jogador_id');
    }

    public function tentativasQuiz(): HasMany
    {
        return $this->hasMany(TentativaQuiz::class, 'jogador_id');
    }
}
