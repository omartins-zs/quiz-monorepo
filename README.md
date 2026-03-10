# Quiz Monorepo

Monorepo didatico para um quiz em tempo real usado em eventos, feiras e acoes presenciais.

## Estrutura

```text
quiz-monorepo
├── docker
│   ├── nginx
│   └── php
├── quiz-api
├── quiz-ranking-ws
└── quiz-frontend
```

## Projetos

### `quiz-api`

API REST principal com Laravel 11.

Responsabilidades:

- cadastrar jogadores
- listar perguntas
- registrar respostas
- calcular pontuacao
- notificar o servico de ranking

### `quiz-ranking-ws`

Servico Laravel dedicado ao ranking em tempo real.

Responsabilidades:

- receber o gatilho interno da API
- recalcular o ranking
- disparar eventos WebSocket com Reverb

Canal:

- `quiz-ranking`

Eventos:

- `RespostaCorretaRegistrada`
- `RankingAtualizado`

### `quiz-frontend`

SPA React + Vite para celular, tablet, TV e telao.

Telas:

- entrada
- perguntas
- ranking ao vivo

## Fluxo

1. Jogador entra em `POST /api/jogadores`
2. Frontend busca perguntas em `GET /api/perguntas`
3. Jogador responde em `POST /api/responder`
4. `RespostaService` valida, calcula pontos, salva e dispara `RespostaRegistrada`
5. `quiz-api` chama `quiz-ranking-ws`
6. `quiz-ranking-ws` recalcula o ranking e transmite `RankingAtualizado`
7. Frontend atualiza o ranking automaticamente via Echo

## Endpoints principais

### `quiz-api`

- `POST /api/jogadores`
- `GET /api/perguntas`
- `GET /api/perguntas/{pergunta}`
- `POST /api/responder`
- `GET /api/ranking`

### `quiz-ranking-ws`

- `POST /api/internal/ranking/atualizar`

## Exemplo de chamadas

### Criar jogador

```http
POST /api/jogadores
Content-Type: application/json

{
  "nome": "Carlos Silva",
  "apelido": "Carlitos"
}
```

### Responder pergunta

```http
POST /api/responder
Content-Type: application/json

{
  "jogador_id": 1,
  "pergunta_id": 1,
  "alternativa_id": 2
}
```

### Escutar ranking

```js
window.Echo.channel("quiz-ranking")
  .listen("RankingAtualizado", (e) => {
    setRanking(e.ranking);
  });
```

## Instalacao

1. Copie `.env.example` para `.env` em cada projeto Laravel.
2. Suba a infraestrutura:

```bash
docker compose up -d --build
```

3. Instale dependencias:

```bash
cd quiz-api
composer install

cd ../quiz-ranking-ws
composer install

cd ../quiz-frontend
npm install
```

4. Gere a chave das aplicacoes Laravel:

```bash
php artisan key:generate
```

5. Rode as migrations no `quiz-api`:

```bash
php artisan migrate
```

## Melhorias futuras

- painel admin para cadastrar perguntas
- timer por pergunta
- ranking por sala
- QR Code de entrada
- relatorio de respostas
