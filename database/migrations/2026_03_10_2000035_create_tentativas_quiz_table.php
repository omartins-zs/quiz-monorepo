<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('tentativas_quiz', function (Blueprint $table) {
            $table->id();
            $table->foreignId('jogador_id')->constrained('jogadores')->cascadeOnDelete();
            $table->unsignedTinyInteger('numero_tentativa');
            $table->string('status', 30)->default('em_andamento');
            $table->unsignedInteger('pontuacao')->default(0);
            $table->unsignedInteger('tempo_total_segundos')->default(0);
            $table->timestamp('iniciada_em')->nullable();
            $table->timestamp('finalizada_em')->nullable();
            $table->timestamp('desistiu_em')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tentativas_quiz');
    }
};
