<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('respostas', function (Blueprint $table) {
            $table->id();
            $table->foreignId('jogador_id')->constrained('jogadores')->cascadeOnDelete();
            $table->foreignId('tentativa_quiz_id')->constrained('tentativas_quiz')->cascadeOnDelete();
            $table->foreignId('pergunta_id')->constrained('perguntas')->cascadeOnDelete();
            $table->foreignId('alternativa_id')->constrained('alternativas')->cascadeOnDelete();
            $table->boolean('correta')->default(false);
            $table->unsignedInteger('tempo_resposta_segundos')->default(0);
            $table->unsignedInteger('pontos')->default(0);
            $table->timestamps();
            $table->unique(['tentativa_quiz_id', 'pergunta_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('respostas');
    }
};
