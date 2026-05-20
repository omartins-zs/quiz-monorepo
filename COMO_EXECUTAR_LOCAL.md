# Como Executar Localmente

Este projeto e um monolito em `Laravel 12 + Inertia.js + React 19 + TypeScript`, com ranking em tempo real usando `Laravel Reverb`.

## 1. Preparar ambiente

Copie o arquivo de ambiente:

```bash
cp .env.example .env
```

Ajuste o bloco local no `.env` conforme sua maquina.

Por padrao, o projeto vem apontando para:

- `APP_URL=http://localhost:8000`
- `DB_CONNECTION=mysql`
- `DB_HOST=127.0.0.1`
- `DB_PORT=3307`
- `DB_DATABASE=quiz-monorepo`
- `DB_USERNAME=root`
- `VITE_DEV_SERVER_HOST=localhost`
- `VITE_DEV_SERVER_PORT=5173`

Se preferir SQLite, o proprio `.env.example` ja traz o bloco comentado.

## 2. Instalar dependencias

Como a stack real deste projeto usa PHP e Node.js, rode:

```bash
composer install
npm install
```

## 3. Inicializacao inicial

Gere a chave e prepare o banco:

```bash
php artisan key:generate
php artisan migrate:fresh --seed
```

## 4. Rodar aplicacao

Opcao recomendada, tudo junto:

```bash
composer run dev
```

Esse comando sobe:

- servidor Laravel
- fila
- logs com `pail`
- Vite em modo desenvolvimento

Se preferir executar manualmente, use terminais separados.

### Terminal 1

```bash
php artisan serve
```

### Terminal 2

```bash
npm run dev
```

Mantenha o Vite em `http://localhost:5173` e abra a aplicacao em `http://localhost:8000`.
Se voce misturar `localhost` e `127.0.0.1`, ajuste o `.env` para manter o mesmo host esperado pelo frontend.

### Terminal 3

```bash
php artisan reverb:start
```

## 5. Filas / Workers

O projeto possui fila no fluxo padrao de desenvolvimento.

Se quiser rodar manualmente:

```bash
php artisan queue:listen --tries=1 --timeout=0
```

Ou:

```bash
php artisan queue:work
```

## 6. Frontend

O frontend existe dentro do proprio projeto e e servido via Inertia + React.

Para desenvolvimento frontend:

```bash
npm run dev
```

Para gerar build:

```bash
npm run build
```

## 7. URLs

Aplicacao local:

- App: [http://localhost:8000](http://localhost:8000)
- Ranking: [http://localhost:8000/ranking](http://localhost:8000/ranking)
- Admin login: [http://localhost:8000/admin/login](http://localhost:8000/admin/login)

APIs:

- `GET /api/perguntas`
- `GET /api/ranking`
- `POST /api/jogadores`
- `POST /api/responder`
- `POST /api/desistir`

## 8. Validacoes uteis

Checagem de tipos:

```bash
npm run types:check
```

Lint:

```bash
npm run lint:check
composer run lint:check
```

Testes:

```bash
php artisan test
```

## 9. Observacoes

- O projeto usa `Laravel Reverb` para tempo real, entao o comando `php artisan reverb:start` e importante para o ranking ao vivo.
- O banco pode ser `MySQL` ou `SQLite`, dependendo da configuracao do `.env`.
- Se a tela abrir preta ou aparecer erro de CORS do Vite, reinicie o `npm run dev` e confirme no `.env`:
  - `APP_URL=http://localhost:8000`
  - `VITE_DEV_SERVER_HOST=localhost`
  - `VITE_DEV_SERVER_PORT=5173`
- O repositório tambem possui [COMO_TESTAR.md](C:/Projetos/quiz-eventos/quiz-monorepo/COMO_TESTAR.md) com um fluxo rapido de teste funcional.
