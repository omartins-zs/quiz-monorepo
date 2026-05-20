# Como Executar com Docker

Este projeto usa `Laravel 12 + Inertia.js + React 19 + TypeScript` e possui estrutura Docker versionada na raiz.

## 1. Preparar ambiente

Copie o arquivo de ambiente:

```bash
cp .env.example .env
```

Para uso com Docker, o `docker-compose.yml` ja injeta as principais variaveis internas dos servicos, como:

- `DB_HOST=mysql`
- `DB_PORT=3306`
- `REDIS_HOST=redis`
- `REVERB_HOST=reverb`

Voce so precisa manter o `.env` existente no projeto para configuracoes gerais da aplicacao.

## 2. Subir containers

Na raiz do `quiz-monorepo`, rode:

```bash
docker compose up -d --build
```

## 3. Inicializacao

Depois que os containers subirem, rode a inicializacao do Laravel:

```bash
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate:fresh --seed
```

Se quiser garantir dependencias do frontend manualmente:

```bash
docker compose exec vite npm install
```

## 4. Servicos do Compose

O ambiente Docker deste projeto sobe:

- `app` -> PHP-FPM / Laravel
- `nginx` -> servidor web
- `mysql` -> banco principal
- `redis` -> cache / suporte ao Reverb
- `queue` -> worker de fila
- `reverb` -> WebSocket em tempo real
- `vite` -> frontend React em modo desenvolvimento

## 5. Acessos

URLs e portas do ambiente Docker:

- Aplicacao: [http://localhost:8000](http://localhost:8000)
- Ranking: [http://localhost:8000/ranking](http://localhost:8000/ranking)
- Admin: [http://localhost:8000/admin/login](http://localhost:8000/admin/login)
- Vite: [http://localhost:5173](http://localhost:5173)
- Reverb / WebSocket: `ws://localhost:8080`

Portas publicadas:

- `8000` -> Nginx / Laravel
- `5173` -> Vite
- `8080` -> Reverb
- `3308` -> MySQL
- `6380` -> Redis

## 6. Logs

Logs gerais:

```bash
docker compose logs -f
```

Logs por servico:

```bash
docker compose logs -f app
docker compose logs -f nginx
docker compose logs -f vite
docker compose logs -f reverb
docker compose logs -f mysql
docker compose logs -f redis
```

## 7. Comandos uteis

Parar tudo:

```bash
docker compose down
```

Parar e remover volumes:

```bash
docker compose down -v
```

Rebuild completo:

```bash
docker compose up -d --build
```

Executar comandos artisan:

```bash
docker compose exec app php artisan about
docker compose exec app php artisan test
```

## 8. Observacoes

- O `vite` roda em container separado para manter o fluxo do frontend coerente com React + Vite.
- O `reverb` tambem roda em container proprio para o ranking em tempo real.
- O `queue` fica separado para processar filas sem travar o processo web.
- O banco publicado externamente usa a porta `3308` para reduzir conflito com MySQLs locais ja instalados no Windows.
