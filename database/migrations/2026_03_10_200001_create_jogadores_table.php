<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('jogadores', function (Blueprint $table) {
            $table->id();
            $table->string('nome');
            $table->string('email', 150)->unique();
            $table->string('telefone', 20);
            $table->string('status', 30)->default('em_andamento');
            $table->unsignedInteger('pontuacao')->default(0);
            $table->unsignedTinyInteger('tentativas')->default(1);
            $table->unsignedInteger('tempo_total_segundos')->default(0);
            $table->timestamp('tentativa_iniciada_em')->nullable();
            $table->timestamp('tentativa_finalizada_em')->nullable();
            $table->timestamp('desistiu_em')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('jogadores');
    }
};
