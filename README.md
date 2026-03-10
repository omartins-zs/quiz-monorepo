# Quiz Monorepo

Projeto unico em Laravel com:

- Inertia + React
- TypeScript
- shadcn/ui
- Laravel Reverb

## Fluxo

1. Jogador entra na tela inicial
2. Frontend cria o jogador via API
3. Perguntas sao carregadas do backend
4. Respostas sao validadas pelo `RespostaService`
5. Ranking e recalculado e broadcastado no canal `quiz-ranking`

## Comandos

```bash
composer install
npm install
php artisan key:generate
php artisan migrate:fresh --seed
php artisan reverb:start
php artisan serve
npm run dev
```
