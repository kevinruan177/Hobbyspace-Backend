# 🚀 TopicLoop Backend - Setup Guide

## Pré-requisitos

Antes de iniciar, certifique-se de ter instalado:
- **Node.js** (versão 18.0.0 ou superior)
- **npm** (versão 9.0.0 ou superior)
- **PostgreSQL** (versão 12 ou superior)

## 📋 Passo 1: Instalar Dependências

```bash
npm install
```

## 🔧 Passo 2: Configurar Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` e configure:

```env
# Banco de Dados PostgreSQL
DATABASE_URL=postgresql://user:password@localhost:5432/topicloop

# JWT Secret (use uma chave segura em produção)
JWT_SECRET=sua_chave_secreta_super_segura

# Porta do servidor
PORT=3000

# Ambiente
NODE_ENV=development
```

### Exemplo de CONNECTION STRING PostgreSQL:
```
postgresql://postgres:senha@localhost:5432/topicloop
```

## 💾 Passo 3: Criar Banco de Dados

```bash
# Crie o banco de dados manualmente no PostgreSQL
createdb topicloop

# Ou via psql:
psql -U postgres
postgres=# CREATE DATABASE topicloop;
```

## 🗄️ Passo 4: Executar Migrations

```bash
npm run migrate
```

Este comando irá:
1. Gerar o cliente Prisma
2. Criar todas as tabelas no banco de dados
3. Executar seeds (se houver)

## ✅ Passo 5: Validar Setup

Verifique se o banco foi criado corretamente:

```bash
npm run prisma:studio
```

Isso abrirá a **Prisma Studio** (interface gráfica do banco de dados).

## 🎬 Passo 6: Iniciar o Servidor

Para desenvolvimento (com reload automático):
```bash
npm run dev
```

Para produção:
```bash
npm start
```

O servidor estará disponível em: `http://localhost:3000`

## 🧪 Testando a API

### Health Check
```bash
curl http://localhost:3000/health
```

### Registrar novo usuário
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

### Fazer Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

## 📁 Estrutura do Projeto

```
src/
 ├── config/           # Configurações
 ├── controllers/      # Controllers da API
 ├── middlewares/      # Middlewares customizados
 ├── prisma/           # Cliente Prisma
 ├── routes/           # Rotas da API
 ├── services/         # Lógica de negócio
 ├── utils/            # Funções utilitárias
 ├── validators/       # Validações
 ├── app.js            # App Express
 └── server.js         # Entry point
prisma/
 ├── schema.prisma     # Schema do banco
 └── migrations/       # Histórico de migrations
```

## 🔑 Endpoints Principais

### Autenticação
- `POST /api/auth/register` - Registrar
- `POST /api/auth/login` - Login

### Usuários
- `GET /api/users/profile` - Perfil do usuário
- `PUT /api/users/profile` - Atualizar perfil
- `GET /api/users/:id` - Obter usuário

### Tópicos
- `GET /api/topics` - Listar tópicos
- `POST /api/topics` - Criar tópico
- `GET /api/topics/:id` - Obter tópico
- `PUT /api/topics/:id` - Atualizar tópico
- `DELETE /api/topics/:id` - Deletar tópico
- `POST /api/topics/:id/like` - Curtir
- `DELETE /api/topics/:id/like` - Descurtir

### Comentários
- `POST /api/topics/:id/comments` - Criar comentário
- `GET /api/topics/:id/comments` - Listar comentários

### Recomendações
- `GET /api/recommendations` - Obter recomendações

## 🐛 Troubleshooting

### Erro: "DATABASE_URL is not defined"
- Certifique-se de que o arquivo `.env` existe
- Verifique se a variável `DATABASE_URL` está configurada

### Erro: "Prisma Client not found"
```bash
npm run prisma:generate
```

### Erro de conexão com PostgreSQL
- Verifique se PostgreSQL está rodando
- Verifique credenciais do banco
- Verifique se o banco `topicloop` foi criado

### Porta 3000 já está em uso
```bash
PORT=3001 npm run dev
```

## 📚 Comandos Úteis

```bash
# Desenvolvimento
npm run dev                 # Inicia com reload automático

# Produção
npm start                   # Inicia servidor

# Prisma
npm run migrate             # Executar migrations
npm run migrate:prod        # Migrations em produção
npm run prisma:generate     # Gerar cliente
npm run prisma:studio       # Abrir GUI do banco

# Linting
npm run lint                # Verificar código

# Testes
npm test                    # Executar testes
```

## 🚀 Deploy

Para fazer deploy em plataformas como Heroku, Railway ou Render:

1. Configure variáveis de ambiente
2. Execute migrations: `npm run migrate:prod`
3. Use `npm start` para iniciar

## 📖 Documentação

- [Express.js](https://expressjs.com/)
- [Prisma ORM](https://www.prisma.io/)
- [JWT](https://jwt.io/)
- [Joi Validation](https://joi.dev/)

## 🤝 Suporte

Para problemas ou dúvidas, verifique:
1. README.md
2. Documentação do Prisma
3. Logs da aplicação

---

**Desenvolvido com ❤️ para TopicLoop**
