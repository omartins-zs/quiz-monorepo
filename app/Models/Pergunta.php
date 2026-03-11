<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Pergunta extends Model
{
    protected $table = 'perguntas';

    protected $fillable = [
        'pergunta',
    ];

    public function alternativas(): HasMany
    {
        return $this->hasMany(Alternativa::class, 'pergunta_id');
    }

    public function respostas(): HasMany
    {
        return $this->hasMany(Resposta::class, 'pergunta_id');
    }
}
