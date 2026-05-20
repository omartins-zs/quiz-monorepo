<div align="center">

<h1 align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" height="36" alt="Laravel" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" height="36" alt="React" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" height="36" alt="TypeScript" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" height="36" alt="MySQL" />
  Quiz Monorepo
</h1>

<p align="center">
  Sistema de quiz em tempo real para eventos, com painel administrativo, fluxo de tentativas e ranking ao vivo.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PHP-8.2+-777BB4?style=for-the-badge&logo=php&logoColor=white" alt="PHP 8.2+" />
  <img src="https://img.shields.io/badge/Laravel-12-red?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel 12" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=0B1020" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Inertia.js-2-9553E9?style=for-the-badge" alt="Inertia.js 2" />
  <img src="https://img.shields.io/badge/Reverb-WebSocket-FF5A1F?style=for-the-badge" alt="Laravel Reverb" />
</p>

</div>

## 📝 Descrição

Aplicação monolítica para quiz em eventos, construída com Laravel no backend e React no frontend, centralizando entrada de jogadores, perguntas, tentativas, ranking em tempo real e administração de conteúdo.

<cite>Sistema de quiz em tempo real com foco em eventos presenciais, fluxo simples de participação e atualização de ranking ao vivo.</cite>

## 🚦 Status do Projeto

<h4 align="center">✅ Quiz Monorepo 🚀 Em desenvolvimento ⚙️</h4>

## 🏗️ Arquitetura do Projeto

- Tipo: `🧱 Monólito`
- Explicação: backend, frontend, painel admin, APIs internas e WebSocket estão no mesmo projeto Laravel, usando Inertia.js para entregar as telas React.

## 🔥 Pré-requisitos

- PHP `8.2+`
- Composer `2+`
- Node.js `18+`
- npm `9+`
- MySQL `8+` ou SQLite
- Extensão/servidor Redis se desejar usar o Reverb em cenários mais completos

## 🚀 Tecnologias Utilizadas

- `PHP 8.2+`
- `Laravel 12`
- `Laravel Reverb`
- `Laravel Fortify`
- `Inertia.js 2`
- `React 19`
- `TypeScript 5`
- `Vite 7`
- `Tailwind CSS 4`
- `Radix UI`
- `shadcn/ui`
- `Laravel Echo`
- `Pusher JS`
- `MySQL`
- `Docker Compose`
- `Pest` e `PHPUnit`

Padrões identificados no projeto:

- MVC
- Service Layer
- Form Requests
- Inertia SPA híbrida
- Broadcasting com WebSocket

## 🔨 Funcionalidades

- Cadastro de jogador com `nome`, `e-mail` e `telefone`
- Limite de até `3` tentativas por e-mail
- Controle de tentativa ativa, finalizada ou desistida
- Resposta de perguntas com persistência no backend
- Cálculo de pontuação por resposta
- Ranking ao vivo com broadcast via Reverb
- Ordenação de ranking por melhor resultado e menor tempo
- Tela pública de ranking
- Painel admin para login
- CRUD de perguntas no admin
- Marcação de alternativa correta no cadastro de perguntas
- Seed inicial com perguntas de futebol

## 🎯 Sobre o Projeto

Sistema desenvolvido demonstrando boas práticas de desenvolvimento, arquitetura limpa e organização de código, com foco em escalabilidade e manutenção.

## 📸 Preview do Projeto

🚧 Preview não disponível no projeto.

## 📊 Documentação da API

### 📁 Documentação do Projeto

- [README.md](C:/Projetos/quiz-eventos/quiz-monorepo/README.md)
- [COMO_TESTAR.md](C:/Projetos/quiz-eventos/quiz-monorepo/COMO_TESTAR.md)
- [COMO_EXECUTAR_LOCAL.md](C:/Projetos/quiz-eventos/quiz-monorepo/COMO_EXECUTAR_LOCAL.md)
- [COMO_EXECUTAR_DOCKER.md](C:/Projetos/quiz-eventos/quiz-monorepo/COMO_EXECUTAR_DOCKER.md)

### 📬 Postman / Collections

🚧 O projeto não possui collections Postman versionadas no repositório.

### 🌐 Swagger

🚧 O projeto não possui Swagger configurado no repositório.

### 🖼️ Prints / Imagens

🚧 O projeto não possui prints ou imagens de interface versionadas no repositório.

## 💻 Comandos

### Instalação

```bash
composer install
cp .env.example .env
php artisan key:generate
npm install
```

### Banco

```bash
php artisan migrate:fresh --seed
```

### Desenvolvimento

```bash
php artisan serve
npm run dev
php artisan reverb:start
```

### Fluxo unificado

```bash
composer run dev
```

### Qualidade

```bash
npm run types:check
npm run lint:check
php artisan test
```

> ⚠️ Estes são comandos básicos. Verifique no projeto arquivos como:
> README.md, COMO_EXECUTAR.md ou docs/ para instruções completas.

## 🧱 Estrutura do Projeto

```text
quiz-monorepo/
├── app/
│   ├── Events/
│   ├── Http/
│   │   ├── Controllers/
│   │   ├── Middleware/
│   │   └── Requests/
│   ├── Models/
│   └── Services/
├── config/
├── database/
│   ├── migrations/
│   └── seeders/
├── resources/
│   └── js/
│       ├── components/
│       └── pages/quiz/
├── routes/
│   ├── api.php
│   └── web.php
├── public/
└── tests/
```

## 🌐 Rotas Principais

Rotas web:

- `/`
- `/perguntas`
- `/ranking`
- `/admin/login`
- `/admin/perguntas`

Rotas de API:

- `GET /api/perguntas`
- `GET /api/ranking`
- `POST /api/jogadores`
- `POST /api/responder`
- `POST /api/desistir`
- `POST /api/admin/perguntas`
- `PUT /api/admin/perguntas/{pergunta}`
- `DELETE /api/admin/perguntas/{pergunta}`

## ⚙️ Execução

Guias criados para este projeto:

- [COMO_EXECUTAR_LOCAL.md](C:/Projetos/quiz-eventos/quiz-monorepo/COMO_EXECUTAR_LOCAL.md)
- [COMO_EXECUTAR_DOCKER.md](C:/Projetos/quiz-eventos/quiz-monorepo/COMO_EXECUTAR_DOCKER.md)

## 🧪 Testes e CI

O repositório possui workflows em:

- [lint.yml](C:/Projetos/quiz-eventos/quiz-monorepo/.github/workflows/lint.yml)
- [tests.yml](C:/Projetos/quiz-eventos/quiz-monorepo/.github/workflows/tests.yml)

## 📝 Melhorias Futuras

- [ ] Adicionar documentação automatizada da API
- [ ] Versionar uma configuração Docker oficial no repositório
- [ ] Adicionar preview visual do projeto
- [ ] Expandir estatísticas administrativas
- [ ] Criar fluxo de múltiplas salas

## 🖋️ Dicas

- Para ambiente local, prefira usar o script `composer run dev` quando quiser subir backend, fila, logs e Vite de uma vez.
- Se o ranking em tempo real não atualizar, confira se o `php artisan reverb:start` está ativo.
- O projeto usa Inertia, então backend e frontend compartilham o mesmo ciclo de execução.

## 📄 Finalização

<div align="center">

Feito com ❤️ por Gabriel Martins 🚀

</div>
