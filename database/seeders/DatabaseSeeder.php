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
        DB::statement('SET FOREIGN_KEY_CHECKS=0');
        DB::table('respostas')->truncate();
        DB::table('alternativas')->truncate();
        DB::table('perguntas')->truncate();
        DB::table('jogadores')->truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1');

        DB::table('perguntas')->insert([
            ['id' => 1, 'pergunta' => 'Qual selecao nacional detem o recorde de maior numero de titulos da Copa do Mundo da FIFA?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 2, 'pergunta' => "Quem e o jogador que mais vezes venceu o premio Ballon d'Or (Bola de Ouro) na historia?", 'created_at' => now(), 'updated_at' => now()],
            ['id' => 3, 'pergunta' => 'Em qual pais foi realizada a primeira Copa do Mundo da FIFA, em 1930?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 4, 'pergunta' => 'Qual clube europeu possui o maior numero de titulos da UEFA Champions League?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 5, 'pergunta' => 'Quem detem o recorde de maior numero de gols marcados em uma unica edicao de Copa do Mundo?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 6, 'pergunta' => 'Qual jogador e conhecido mundialmente pelo apelido "O Rei do Futebol"?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 7, 'pergunta' => 'Qual selecao venceu a Eurocopa de 2004 em uma das maiores zebras da historia?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 8, 'pergunta' => 'Qual goleiro e o unico na historia a ter vencido a Bola de Ouro (Ballon d\'Or)?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 9, 'pergunta' => 'Quanto tempo dura cada tempo de uma partida oficial de futebol, sem acrescimos?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 10, 'pergunta' => 'Qual destes estadios e conhecido como "Templo do Futebol" e sediou duas finais de Copa do Mundo (1950 e 2014)?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 11, 'pergunta' => 'Quem marcou o famoso gol conhecido como "A Mao de Deus" contra a Inglaterra em 1986?', 'created_at' => now(), 'updated_at' => now()],
            ['id' => 12, 'pergunta' => 'Qual e a cor do cartao que o arbitro exibe para expulsar um jogador imediatamente do campo?', 'created_at' => now(), 'updated_at' => now()],
        ]);

        DB::table('alternativas')->insert([
            ['pergunta_id' => 1, 'texto' => 'Alemanha', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 1, 'texto' => 'Brasil', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 1, 'texto' => 'Italia', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 1, 'texto' => 'Argentina', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 2, 'texto' => 'Cristiano Ronaldo', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 2, 'texto' => 'Pele', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 2, 'texto' => 'Lionel Messi', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 2, 'texto' => 'Zinedine Zidane', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 3, 'texto' => 'Brasil', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 3, 'texto' => 'Franca', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 3, 'texto' => 'Uruguai', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 3, 'texto' => 'Inglaterra', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 4, 'texto' => 'Milan', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 4, 'texto' => 'Bayern de Munique', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 4, 'texto' => 'Liverpool', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 4, 'texto' => 'Real Madrid', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 5, 'texto' => 'Just Fontaine', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 5, 'texto' => 'Gerd Muller', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 5, 'texto' => 'Ronaldo Nazario', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 5, 'texto' => 'Kylian Mbappe', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 6, 'texto' => 'Diego Maradona', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 6, 'texto' => 'Pele', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 6, 'texto' => 'Johan Cruyff', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 6, 'texto' => 'Eusebio', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 7, 'texto' => 'Portugal', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 7, 'texto' => 'Grecia', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 7, 'texto' => 'Dinamarca', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 7, 'texto' => 'Republica Tcheca', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 8, 'texto' => 'Gianluigi Buffon', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 8, 'texto' => 'Lev Yashin', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 8, 'texto' => 'Manuel Neuer', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 8, 'texto' => 'Oliver Kahn', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 9, 'texto' => '40 minutos', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 9, 'texto' => '45 minutos', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 9, 'texto' => '50 minutos', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 9, 'texto' => '35 minutos', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 10, 'texto' => 'Wembley', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 10, 'texto' => 'Maracana', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 10, 'texto' => 'Camp Nou', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 10, 'texto' => 'Santiago Bernabeu', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 11, 'texto' => 'Pele', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 11, 'texto' => 'Diego Maradona', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 11, 'texto' => 'Zico', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 11, 'texto' => 'Thierry Henry', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 12, 'texto' => 'Azul', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 12, 'texto' => 'Amarelo', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 12, 'texto' => 'Vermelho', 'correta' => true, 'created_at' => now(), 'updated_at' => now()],
            ['pergunta_id' => 12, 'texto' => 'Branco', 'correta' => false, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}
