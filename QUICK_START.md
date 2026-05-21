# 🎯 TopicLoop Backend - Resumo Rápido

## ⚡ Início Rápido (5 minutos)

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar banco de dados (escolha uma opção)

**Opção A - Com Docker (FÁCIL):**
```bash
docker-compose up -d
```

**Opção B - PostgreSQL local:**
Edite `.env` e adicione sua URL do PostgreSQL

### 3. Criar tabelas
```bash
npm run migrate
```

### 4. Iniciar servidor
```bash
npm run dev
```

Pronto! 🚀 Acesse: `http://localhost:3000/health`

---

## 📍 O que você tem agora?

### ✅ API Completa com:
- 🔐 **Autenticação JWT**
- 👤 **Gerencimento de Usuários**
- 📖 **CRUD de Tópicos**
- 💬 **Sistema de Comentários**
- ❤️ **Sistema de Likes**
- ⭐ **Recomendações Personalizadas**

### ✅ Stack Moderno:
- Node.js + Express
- PostgreSQL + Prisma ORM
- JWT + bcrypt
- Joi Validation
- CORS habilitado

### ✅ Código Profissional:
- Arquitetura em camadas
- Middleware de autenticação
- Tratamento global de erros
- Respostas padronizadas em JSON
- Validação em múltiplos níveis

---

## 📚 Documentação

| Arquivo | Conteúdo |
|---------|----------|
| `README.md` | Visão geral e features |
| `SETUP.md` | Guia de setup detalhado |
| `API_DOCUMENTATION.md` | Todos os endpoints |
| `ARCHITECTURE.md` | Como o código está organizado |
| `INICIO.md` | Guia prático de início |

---

## 🔑 Endpoints Principais

### Autenticação
```
POST   /api/auth/register       # Registrar usuário
POST   /api/auth/login          # Login e obter token
```

### Usuários
```
GET    /api/users/profile       # Meu perfil
PUT    /api/users/profile       # Atualizar perfil
GET    /api/users/:id           # Perfil de outro usuário
```

### Tópicos
```
GET    /api/topics              # Listar todos os tópicos
POST   /api/topics              # Criar novo tópico
GET    /api/topics/:id          # Detalhe do tópico
PUT    /api/topics/:id          # Editar tópico
DELETE /api/topics/:id          # Deletar tópico
POST   /api/topics/:id/like     # Curtir tópico
DELETE /api/topics/:id/like     # Descurtir tópico
```

### Comentários
```
GET    /api/topics/:id/comments       # Listar comentários
POST   /api/topics/:id/comments       # Criar comentário
```

### Recomendações
```
GET    /api/recommendations    # Tópicos recomendados para você
```

---

## 🧪 Testar Imediatamente

### 1. Registrar usuário (obter token)
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

Copie o token do response!

### 2. Usar o token para criar tópico
```bash
curl -X POST http://localhost:3000/api/topics \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -d '{
    "title": "Qual é o futuro da IA?",
    "description": "Discussão sobre inteligência artificial nos próximos 10 anos",
    "category": "tecnologia"
  }'
```

### 3. Listar tópicos (sem token)
```bash
curl http://localhost:3000/api/topics
```

---

## 🗂️ Estrutura de Pastas

```
src/
├── config/       ⚙️  Configurações
├── controllers/  🎯 Recebem requisições
├── routes/       🛣️  Definem endpoints
├── services/     💼 Lógica de negócio
├── middlewares/  🔒 Auth, validação, erros
├── prisma/       🗄️  Banco de dados
├── utils/        🔧 Funções úteis
├── validators/   ✅ Validação
└── __tests__/    🧪 Testes

prisma/
└── schema.prisma 🏛️  Schema do banco
```

---

## 🎓 Conceitos Principais

### JWT Token
- Enviado no header: `Authorization: Bearer TOKEN`
- Válido por 7 dias
- Contém userId

### Autenticação
- Senhas hasheadas com bcrypt
- Middleware protege rotas
- Login retorna token JWT

### Validação
- Joi valida entrada
- Services validam regras de negócio
- Erros globais tratados

### Banco de Dados
- Prisma ORM abstrai PostgreSQL
- Migrations versionam schema
- Relacionamentos definidos no schema

---

## 🔄 Fluxo de uma Requisição

```
Cliente → Rota → Middleware Auth → Middleware Validação → Controller → Service → Banco de Dados
   ↓       ↓          ↓                    ↓                   ↓         ↓            ↓
POST    Recebe    Verifica         Valida dados         Extrai       Aplica      Retorna
/api/   route     JWT              com Joi              dados         lógica     dados
topics           Extrai user                           da req        negócio
                                                       Chama
                                                       service
```

---

## 🚀 Próximos Passos

1. **Testar a API** - Crie usuários, tópicos, comentários
2. **Customizar** - Adicione campos conforme necessário
3. **Frontend** - Conecte um aplicativo web/mobile
4. **Deploy** - Envie para Heroku, Railway, etc
5. **Melhorias** - Adicione WebSockets, cache, etc

---

## 📞 Troubleshooting Rápido

| Problema | Solução |
|----------|---------|
| Porta 3000 em uso | `PORT=3001 npm run dev` |
| DATABASE_URL not found | Verifique arquivo `.env` |
| Cannot find module | `npm install` |
| Conexão PostgreSQL falha | Verifique credenciais em `.env` |

---

## 📊 Checklist de Setup

- [ ] Clonou o projeto
- [ ] Executou `npm install`
- [ ] Configurou `.env`
- [ ] PostgreSQL está rodando
- [ ] Executou `npm run migrate`
- [ ] Iniciou com `npm run dev`
- [ ] Testou `GET /health`
- [ ] Criou um usuário (POST /api/auth/register)
- [ ] Criou um tópico com o token

---

## 🎉 Pronto!

Seu backend está **100% funcional** e pronto para conectar com um frontend!

**Comando para começar:**
```bash
npm run dev
```

---

**💡 Dica:** Leia `SETUP.md` para instruções mais detalhadas!

**Desenvolvido com ❤️ para TopicLoop**
