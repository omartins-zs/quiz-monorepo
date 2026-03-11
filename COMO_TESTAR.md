# Como Testar o Quiz Monorepo

## Antes de tudo

Se ainda nao estiver com o `.env` pronto, rode primeiro:

```bash
cd C:\Projetos\quiz-eventos\quiz-monorepo
php artisan key:generate
php artisan migrate:fresh --seed
```

## Subindo o projeto

Rode estes comandos em terminais separados dentro de `quiz-monorepo`.

### Terminal 1

```bash
cd C:\Projetos\quiz-eventos\quiz-monorepo
php artisan serve
```

### Terminal 2

```bash
cd C:\Projetos\quiz-eventos\quiz-monorepo
npm run dev
```

### Terminal 3

```bash
cd C:\Projetos\quiz-eventos\quiz-monorepo
php artisan reverb:start
```

## Acesso

Abra no navegador:

- [http://127.0.0.1:8000](http://127.0.0.1:8000)

## Fluxo para testar

1. Abrir a tela inicial
2. Criar um jogador
3. Responder as perguntas
4. Abrir o ranking em outra aba:

- [http://127.0.0.1:8000/ranking](http://127.0.0.1:8000/ranking)

5. Responder novamente e validar se o ranking atualiza em tempo real

## Erro comum

### `Illuminate\Foundation\ViteManifestNotFoundException`

Erro:

```text
Illuminate\Foundation\ViteManifestNotFoundException
vendor\laravel\framework\src\Illuminate\Foundation\Vite.php:946
Vite manifest not found at: C:\Projetos\quiz-eventos\quiz-monorepo\public\build\manifest.json
```

Esse erro acontece porque o Laravel esta tentando carregar os arquivos do frontend, mas o Vite ainda nao gerou o `manifest.json`.

## Como resolver

### Opcao 1: Desenvolvimento

No `quiz-monorepo`, rode:

```bash
npm run dev
```

E em outro terminal:

```bash
php artisan serve
```

Se usar ranking em tempo real, em outro terminal tambem:

```bash
php artisan reverb:start
```

### Opcao 2: Build estatico

Se quiser so gerar os arquivos para o Laravel encontrar o manifest:

```bash
npm run build
```

Isso vai criar:

- `public/build/manifest.json`

## Resumo rapido

### Terminal 1

```bash
cd C:\Projetos\quiz-eventos\quiz-monorepo
npm run dev
```

### Terminal 2

```bash
cd C:\Projetos\quiz-eventos\quiz-monorepo
php artisan serve
```

### Terminal 3

```bash
cd C:\Projetos\quiz-eventos\quiz-monorepo
php artisan reverb:start
```

Depois abra:

- [http://127.0.0.1:8000](http://127.0.0.1:8000)
