<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('jogadores', function (Blueprint $table) {
            $table->unsignedInteger('melhor_pontuacao')->default(0)->after('pontuacao');
            $table->unsignedInteger('melhor_tempo_total_segundos')->nullable()->after('tempo_total_segundos');
        });
    }

    public function down(): void
    {
        Schema::table('jogadores', function (Blueprint $table) {
            $table->dropColumn(['melhor_pontuacao', 'melhor_tempo_total_segundos']);
        });
    }
};
