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
        'pontuacao',
        'tentativas',
    ];

    public function respostas(): HasMany
    {
        return $this->hasMany(Resposta::class, 'jogador_id');
    }
}
