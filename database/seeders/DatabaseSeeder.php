<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        DB::table('respostas')->truncate();
        DB::table('alternativas')->truncate();
        DB::table('perguntas')->truncate();
        DB::table('jogadores')->truncate();

        DB::table('perguntas')->insert([
            ['id' => 1, 'pergunta' => 'Qual empresa criou o Laravel?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 2, 'pergunta' => 'Qual tecnologia transmite o ranking em tempo real?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 3, 'pergunta' => 'Qual comando inicia o servidor local do Laravel?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 4, 'pergunta' => 'Qual biblioteca conecta o frontend ao Reverb?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 5, 'pergunta' => 'Qual banco relacional e muito usado com Laravel?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 6, 'pergunta' => 'Qual recurso do Laravel usamos para validar entradas?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 7, 'pergunta' => 'Qual camada centraliza a regra de negocio da resposta?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 8, 'pergunta' => 'Qual arquivo define as rotas de API do projeto?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 9, 'pergunta' => 'Qual tecnologia foi usada nas views deste monorepo?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 10, 'pergunta' => 'O ranking e atualizado por qual evento broadcastado?', 'created_at' => now(), 'updated_at' => now()],
        ]);

        DB::table('alternativas')->insert([
            ['pergunta_id' => 1, 'texto' => 'Taylor Otwell', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 1, 'texto' => 'DHH', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 1, 'texto' => 'TC39', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 1, 'texto' => 'W3C', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 2, 'texto' => 'WebSocket', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 2, 'texto' => 'FTP', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 2, 'texto' => 'SMTP', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 2, 'texto' => 'SOAP', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 3, 'texto' => 'php artisan serve', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 3, 'texto' => 'npm serve', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 3, 'texto' => 'composer up', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 3, 'texto' => 'laravel run app', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 4, 'texto' => 'Laravel Echo', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 4, 'texto' => 'jQuery UI', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 4, 'texto' => 'Redux Saga', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 4, 'texto' => 'Chart.js', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 5, 'texto' => 'MySQL', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 5, 'texto' => 'Redis', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 5, 'texto' => 'Vite', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 5, 'texto' => 'Tailwind', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 6, 'texto' => 'Form Request', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 6, 'texto' => 'Seeder', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 6, 'texto' => 'Factory', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 6, 'texto' => 'Blade Slot', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 7, 'texto' => 'Service', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 7, 'texto' => 'Middleware', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 7, 'texto' => 'Migration', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 7, 'texto' => 'View', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 8, 'texto' => 'routes/api.php', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 8, 'texto' => 'config/app.php', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 8, 'texto' => 'public/index.php', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 8, 'texto' => 'vite.config.ts', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 9, 'texto' => 'React com Inertia', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 9, 'texto' => 'Angular puro', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 9, 'texto' => 'jQuery Mobile', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 9, 'texto' => 'Backbone', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 10, 'texto' => 'RankingAtualizado', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 10, 'texto' => 'UsuarioCriado', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 10, 'texto' => 'TelaAberta', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 10, 'texto' => 'BuildFinalizado', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
