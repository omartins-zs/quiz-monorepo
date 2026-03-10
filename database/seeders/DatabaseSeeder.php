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
        DB::table('perguntas')->insert([
            [
                'id' => 1,
                'pergunta' => 'Qual empresa criou o Laravel?',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'id' => 2,
                'pergunta' => 'Qual tecnologia transmite o ranking em tempo real?',
                'created_at' => now(),
                'updated_at' => now(),
            ],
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
        ]);
    }
}
