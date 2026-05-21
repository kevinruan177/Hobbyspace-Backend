# 🏗️ Arquitetura do TopicLoop Backend

## Visão Geral

O TopicLoop Backend segue uma **arquitetura em camadas (Layered Architecture)** com separação clara de responsabilidades, facilitando manutenção, testes e escalabilidade.

---

## 📊 Camadas da Aplicação

### 1. **Routes Layer** (`src/routes/`)
- Define os endpoints da API
- Mapeia métodos HTTP (GET, POST, PUT, DELETE) para controllers
- Aplica middlewares de autenticação e validação

**Exemplo:**
```javascript
router.post('/topics', authenticate, validateRequest(createTopicSchema), topicController.create);
```

---

### 2. **Controllers Layer** (`src/controllers/`)
- Recebe requisições HTTP
- Valida dados recebidos
- Chama os serviços
- Retorna respostas HTTP padronizadas
- **Responsabilidade:** Orchestração de requisições

**Padrão:**
```javascript
async create(req, res, next) {
  try {
    const result = await service.create(req.body, req.user.id);
    res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error); // Passa para errorHandler
  }
}
```

---

### 3. **Services Layer** (`src/services/`)
- **Contém toda a lógica de negócio**
- Valida regras de negócio
- Interage com banco de dados (via Prisma)
- Reutilizável em diferentes contextos
- **Responsabilidade:** Lógica de negócio

**Exemplo:**
```javascript
async like(topicId, userId) {
  const topic = await prisma.topic.findUnique({ where: { id: topicId } });
  if (!topic) throwNotFound('Topic not found');
  
  const existingLike = await prisma.like.findUnique({
    where: { topicId_userId: { topicId, userId } }
  });
  if (existingLike) return;
  
  await prisma.like.create({ data: { topicId, userId } });
}
```

---

### 4. **Data Access Layer** (`src/prisma/`)
- **Acesso ao banco de dados**
- Abstração do banco via Prisma ORM
- Queries são definidas nos serviços
- **Responsabilidade:** Operações CRUD

---

### 5. **Middlewares Layer** (`src/middlewares/`)
- **authenticate.js** - Valida JWT e extrai usuário
- **errorHandler.js** - Trata erros globalmente
- **validateRequest.js** - Valida schemas com Joi

**Fluxo:**
```
Requisição → Middlewares → Route → Controller → Service → Prisma → DB
    ↓            ↓           ↓         ↓          ↓         ↓      ↓
Routes    Auth, Validation  Endpoint  Request    Logic     Query  Response
```

---

### 6. **Utilities** (`src/utils/`)
- **jwt.js** - Funções JWT (generate, verify)
- **password.js** - Hash e comparação de senhas
- **errors.js** - Classe de erro customizada
- **constants.js** - Constantes da aplicação

---

### 7. **Validators** (`src/validators/`)
- **Schemas Joi** para validação de entrada
- Reutilizáveis em múltiplos endpoints
- Mensagens de erro customizadas

**Exemplo:**
```javascript
const createTopicSchema = Joi.object({
  title: Joi.string().min(3).max(200).required(),
  description: Joi.string().min(10).max(5000).required(),
  category: Joi.string().min(2).required()
});
```

---

### 8. **Config** (`src/config/`)
- **env.js** - Configurações centralizadas
- Acesso a variáveis de ambiente
- Validação de variáveis obrigatórias

---

## 🔄 Fluxo de uma Requisição

### Exemplo: Criar um novo tópico

```
1. Cliente envia requisição
   POST /api/topics
   Authorization: Bearer TOKEN
   Body: { title, description, category }

2. Express roteia para a rota
   routes/topicRoutes.js → POST /

3. Middlewares executam em ordem
   ✓ authenticate - Valida JWT, extrai userId
   ✓ validateRequest - Valida body com Joi

4. Controller recebe requisição
   topicController.create()
   - Extrai req.user.id (do middleware de auth)
   - Extrai req.body (validado)

5. Service executa lógica de negócio
   topicService.create(data, userId)
   - Valida regras de negócio
   - Chama Prisma para criar tópico

6. Prisma interage com PostgreSQL
   prisma.topic.create({ data })
   - Insere em banco de dados
   - Retorna tópico criado

7. Service retorna resultado
   { id, title, description, ... }

8. Controller formata resposta
   res.status(201).json({
     success: true,
     message: 'Topic created',
     data: topic
   })

9. Cliente recebe resposta
   Status 201 Created + JSON payload
```

---

## 📚 Padrão de Resposta

### Sucesso
```javascript
{
  success: true,
  statusCode: 200,
  message: "Operação realizada com sucesso",
  data: { /* dados */ }
}
```

### Erro
```javascript
{
  success: false,
  statusCode: 400,
  message: "Erro na validação",
  details: [
    { field: "email", message: "Email inválido" }
  ]
}
```

---

## 🔐 Fluxo de Autenticação

```
1. Cliente faz login
   POST /api/auth/login
   { email, password }

2. AuthService:
   - Busca usuário por email
   - Compara senha com bcrypt
   - Gera JWT token

3. JWT gerado com:
   - payload: { userId }
   - secret: JWT_SECRET
   - expiry: 7d

4. Cliente armazena token

5. Cliente envia em requisições protegidas:
   Header: Authorization: Bearer TOKEN

6. AuthMiddleware:
   - Extrai token do header
   - Valida assinatura
   - Extrai userId
   - Adiciona req.user = { id: userId }

7. Controller acessa req.user.id
```

---

## 📊 Entidades e Relacionamentos

### Schema do Banco

```
User (1) ──→ (N) Topic
User (1) ──→ (N) Comment
User (1) ──→ (N) Like

Topic (1) ──→ (N) Comment
Topic (1) ──→ (N) Like

User (1) ──→ (N) UserInterest
```

### Campos Principais

**User**
- id (PK)
- name, email, password
- interests (array)
- createdAt, updatedAt

**Topic**
- id (PK)
- title, description, category
- userId (FK)
- createdAt, updatedAt

**Comment**
- id (PK)
- content
- topicId (FK), userId (FK)
- createdAt, updatedAt

**Like**
- id (PK)
- topicId (FK), userId (FK)
- unique: (topicId, userId)

---

## 🎯 Princípios de Design

### 1. **Separation of Concerns**
- Cada camada tem uma responsabilidade
- Controllers não contêm lógica de negócio
- Services não tratam HTTP

### 2. **DRY (Don't Repeat Yourself)**
- Validadores reutilizáveis
- Serviços centralizados
- Utilitários compartilhados

### 3. **SOLID Principles**
- Single Responsibility - Cada classe faz uma coisa
- Open/Closed - Aberto para extensão, fechado para modificação
- Dependency Inversion - Depender de abstrações

### 4. **Error Handling**
- Erros customizados (ApiError)
- Middleware global de erro
- Status codes HTTP corretos

### 5. **Validação em Múltiplos Níveis**
- Validação de entrada (Joi)
- Validação de negócio (Services)
- Validação de banco (Prisma)

---

## 🧩 Como Adicionar uma Nova Funcionalidade

### Exemplo: Sistema de Notificações

**Passo 1:** Criar Service
```javascript
// src/services/notificationService.js
async create(userId, data) {
  return prisma.notification.create({
    data: { userId, ...data }
  });
}
```

**Passo 2:** Criar Controller
```javascript
// src/controllers/notificationController.js
async getNotifications(req, res, next) {
  const notifications = await notificationService.get(req.user.id);
  res.json({ success: true, data: notifications });
}
```

**Passo 3:** Criar Rotas
```javascript
// src/routes/notificationRoutes.js
router.get('/', authenticate, notificationController.getNotifications);
```

**Passo 4:** Registrar Rotas
```javascript
// src/app.js
app.use('/api/notifications', notificationRoutes);
```

---

## 🚀 Escalabilidade

### Pronto para:
- ✅ Cache (Redis)
- ✅ Message queues (RabbitMQ)
- ✅ WebSockets (Socket.io)
- ✅ Microserviços
- ✅ GraphQL
- ✅ Testing
- ✅ CI/CD

---

## 📈 Performance

### Otimizações Implementadas:
- Pagination nos endpoints
- Seleção de campos específicos (select)
- Índices no banco de dados
- Validação antes de queries

### Potenciais Melhorias:
- Cache com Redis
- Rate limiting
- Compression
- Database query optimization
- Image optimization

---

## 🧪 Testabilidade

A arquitetura facilita testes:

```javascript
// Testar service isoladamente
describe('topicService', () => {
  test('should create topic', async () => {
    const topic = await topicService.create(data, userId);
    expect(topic.id).toBeDefined();
  });
});

// Services não dependem de HTTP
// Fácil mockar banco de dados
```

---

## 📚 Estrutura Final

```
TopicLoop Backend
├── src/
│   ├── config/
│   │   └── env.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── topicController.js
│   │   ├── commentController.js
│   │   └── recommendationController.js
│   ├── middlewares/
│   │   ├── authenticate.js
│   │   ├── errorHandler.js
│   │   └── validateRequest.js
│   ├── prisma/
│   │   └── client.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── topicRoutes.js
│   │   ├── commentRoutes.js
│   │   └── recommendationRoutes.js
│   ├── services/
│   │   ├── authService.js
│   │   ├── userService.js
│   │   ├── topicService.js
│   │   ├── commentService.js
│   │   └── recommendationService.js
│   ├── utils/
│   │   ├── jwt.js
│   │   ├── password.js
│   │   ├── errors.js
│   │   └── constants.js
│   ├── validators/
│   │   ├── authValidator.js
│   │   ├── userValidator.js
│   │   ├── topicValidator.js
│   │   └── commentValidator.js
│   ├── __tests__/
│   │   └── example.test.js
│   ├── app.js
│   └── server.js
├── prisma/
│   └── schema.prisma
├── .env
├── .env.example
├── package.json
├── docker-compose.yml
└── README.md
```

---

**Arquitetura moderna, escalável e profissional! 🎯**
