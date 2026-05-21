# 🎉 TopicLoop Backend - Setup Completo!

Parabéns! Seu backend do TopicLoop foi criado com sucesso! 🚀

## 📋 O que foi criado?

✅ **Estrutura completa do projeto** com arquitetura profissional (MVC)
✅ **Autenticação JWT** com bcrypt para hash de senhas
✅ **API RESTful** com endpoints para:
   - Autenticação (register, login)
   - Usuários (profile, update, get)
   - Tópicos (CRUD, like/unlike)
   - Comentários (create, list)
   - Recomendações (baseada em interesses)

✅ **Banco de dados PostgreSQL** com Prisma ORM
✅ **Validação de dados** com Joi
✅ **Middleware de tratamento de erros** global
✅ **Middleware de autenticação JWT** para rotas protegidas
✅ **Documentação completa** da API

---

## 🚀 Iniciando o Backend

### Passo 1: Instalar PostgreSQL (se ainda não tiver)

**Opção A - Usando Docker (RECOMENDADO):**
```bash
docker-compose up -d
```

**Opção B - Instalar localmente:**
- Baixe em: https://www.postgresql.org/download/
- Configure a conexão no arquivo `.env`

### Passo 2: Configurar Banco de Dados

Se usar Docker, a URL já está configurada no `.env`. Se usar PostgreSQL local:

1. Edite o arquivo `.env`:
```env
DATABASE_URL=postgresql://seu_usuario:sua_senha@localhost:5432/topicloop
JWT_SECRET=sua_chave_secreta
PORT=3000
NODE_ENV=development
```

2. Crie o banco de dados:
```bash
# Via psql
psql -U postgres
CREATE DATABASE topicloop;
```

### Passo 3: Executar Migrations (Criar Tabelas)

```bash
npm run migrate
```

Este comando:
- Gera o cliente Prisma
- Cria todas as tabelas no banco
- Executa as migrations

### Passo 4: Iniciar o Servidor

```bash
npm run dev
```

Você verá:
```
🚀 Server is running on http://localhost:3000
📝 API documentation available at http://localhost:3000/api
💊 Health check available at http://localhost:3000/health
```

---

## 🧪 Testando a API

### 1. Health Check
```bash
curl http://localhost:3000/health
```

### 2. Registrar novo usuário
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

Você receberá um token JWT no response. Copie-o!

### 3. Criar um tópico (use o token recebido)
```bash
curl -X POST http://localhost:3000/api/topics \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{
    "title": "O futuro da IA",
    "description": "Qual é o futuro da inteligência artificial nos próximos 10 anos?",
    "category": "tecnologia"
  }'
```

### 4. Listar tópicos
```bash
curl http://localhost:3000/api/topics
```

---

## 📚 Documentação

Veja os arquivos de documentação:

- **README.md** - Visão geral do projeto
- **SETUP.md** - Guia detalhado de setup
- **API_DOCUMENTATION.md** - Documentação completa de endpoints
- **src/** - Código-fonte organizado por funcionalidade

---

## 📁 Estrutura do Projeto

```
src/
 ├── config/           # Configurações e variáveis de ambiente
 ├── controllers/      # Controllers da API (requisições/respostas)
 ├── middlewares/      # Middlewares (auth, validation, errors)
 ├── prisma/           # Cliente Prisma
 ├── routes/           # Definição de rotas
 ├── services/         # Lógica de negócio
 ├── utils/            # Funções utilitárias
 ├── validators/       # Schemas de validação (Joi)
 ├── __tests__/        # Testes
 ├── app.js            # Aplicação Express
 └── server.js         # Entry point

prisma/
 ├── schema.prisma     # Schema do banco de dados
 └── migrations/       # Histórico de migrations (criado automaticamente)
```

---

## 🛠️ Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev                 # Inicia com reload automático (nodemon)

# Produção
npm start                   # Inicia o servidor normalmente

# Prisma
npm run migrate             # Executar migrations (dev)
npm run migrate:prod        # Migrations em produção
npm run prisma:generate     # Gerar cliente Prisma
npm run prisma:studio       # Abrir Prisma Studio (GUI do banco)

# Qualidade
npm run lint                # Executar ESLint (se configurado)

# Testes
npm test                    # Executar testes
```

---

## 🔐 Segurança

✅ Senhas hasheadas com **bcrypt**
✅ Autenticação com **JWT** (stateless)
✅ CORS configurado
✅ Validação de entrada com **Joi**
✅ Tratamento global de erros
✅ Suporte a variáveis de ambiente

---

## 🚀 Deploy

Seu backend está pronto para deploy em:
- **Heroku**
- **Railway** (RECOMENDADO - fácil e grátis)
- **Render**
- **AWS**
- **DigitalOcean**

Passos básicos para deploy:
1. Configure variáveis de ambiente
2. Execute migrations: `npm run migrate:prod`
3. Use `npm start` para iniciar

---

## 🎯 Próximos Passos

1. **Implemente o frontend** conectando aos endpoints da API
2. **Adicione mais funcionalidades** conforme necessário
3. **Configure autenticação OAuth** (Google, GitHub)
4. **Implemente WebSockets** para notificações em tempo real
5. **Adicione rate limiting** para proteção
6. **Configure CI/CD** para testes automáticos

---

## 📞 Suporte e Troubleshooting

### Erro: "DATABASE_URL is not defined"
```
Solução: Verifique se .env existe e contém DATABASE_URL
```

### Erro: "Cannot find module 'prisma'"
```
Solução: npm install
```

### Porta 3000 já em uso
```
Solução: PORT=3001 npm run dev
```

### Erro de conexão PostgreSQL
```
Solução: 
1. Verifique se PostgreSQL está rodando
2. Verifique credenciais em .env
3. Certifique-se de que o banco foi criado
```

---

## 📖 Links Úteis

- [Express.js](https://expressjs.com/)
- [Prisma ORM](https://www.prisma.io/docs/)
- [JWT.io](https://jwt.io/)
- [Joi Validation](https://joi.dev/api/)
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js)

---

## ✨ Recursos Implementados

### ✅ Autenticação
- [x] Registro de usuário
- [x] Login com JWT
- [x] Middleware de proteção de rotas

### ✅ Usuários
- [x] Criar perfil
- [x] Atualizar perfil
- [x] Buscar usuário

### ✅ Tópicos
- [x] CRUD completo
- [x] Sistema de likes
- [x] Contagem de comentários

### ✅ Comentários
- [x] Criar comentário
- [x] Listar comentários

### ✅ Recomendações
- [x] Recomendações baseadas em interesses
- [x] Fallback para tópicos recentes

### ✅ Qualidade de Código
- [x] Validação com Joi
- [x] Tratamento global de erros
- [x] Middlewares customizados
- [x] Padrão RESTful
- [x] Respostas JSON padronizadas

---

## 🎉 Pronto para usar!

Seu backend está **100% pronto** para começar a desenvolver e conectar com um frontend!

**Comande para iniciar:**
```bash
npm run dev
```

---

**Desenvolvido com ❤️ para TopicLoop**

Boa sorte com seu projeto! 🚀
