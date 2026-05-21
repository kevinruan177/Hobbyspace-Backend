# 🧪 Guia de Testes - TopicLoop API

Este guia oferece exemplos práticos para testar todos os endpoints da API.

## 🛠️ Ferramentas Recomendadas

- **cURL** (linha de comando)
- **Postman** (interface gráfica)
- **Insomnia** (interface gráfica)
- **Thunder Client** (VS Code extension)

## 📝 Pré-requisitos

1. Backend rodando: `npm run dev`
2. PostgreSQL configurado e rodando
3. Banco de dados criado: `npm run migrate`

---

## 🔐 1. Autenticação

### 1.1 Registrar Novo Usuário

**Endpoint:** `POST /api/auth/register`

**cURL:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

**Resposta (201):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "João Silva",
      "email": "joao@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

💾 **Copie o token para usar nos próximos testes!**

---

### 1.2 Login

**Endpoint:** `POST /api/auth/login`

**cURL:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Logged in successfully",
  "data": {
    "user": {
      "id": 1,
      "name": "João Silva",
      "email": "joao@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

## 👤 2. Usuários

### 2.1 Obter Perfil do Usuário Autenticado

**Endpoint:** `GET /api/users/profile`

**cURL:**
```bash
curl -X GET http://localhost:3000/api/users/profile \
  -H "Authorization: Bearer SEU_TOKEN"
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Profile retrieved successfully",
  "data": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@example.com",
    "interests": [],
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 2.2 Atualizar Perfil

**Endpoint:** `PUT /api/users/profile`

**cURL:**
```bash
curl -X PUT http://localhost:3000/api/users/profile \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "name": "João Silva Atualizado",
    "interests": ["tecnologia", "games", "música"]
  }'
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Profile updated successfully",
  "data": {
    "id": 1,
    "name": "João Silva Atualizado",
    "email": "joao@example.com",
    "interests": ["tecnologia", "games", "música"],
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 2.3 Obter Usuário por ID

**Endpoint:** `GET /api/users/:id`

**cURL:**
```bash
curl -X GET http://localhost:3000/api/users/1 \
  -H "Authorization: Bearer SEU_TOKEN"
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User retrieved successfully",
  "data": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@example.com",
    "interests": ["tecnologia"],
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

## 📖 3. Tópicos

### 3.1 Criar Novo Tópico

**Endpoint:** `POST /api/topics`

**cURL:**
```bash
curl -X POST http://localhost:3000/api/topics \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "title": "O futuro da inteligência artificial",
    "description": "Qual é o futuro da inteligência artificial nos próximos 10 anos? Como ela vai impactar nossas vidas?",
    "category": "tecnologia"
  }'
```

**Resposta (201):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Topic created successfully",
  "data": {
    "id": 1,
    "title": "O futuro da inteligência artificial",
    "description": "Qual é o futuro da inteligência artificial nos próximos 10 anos?...",
    "category": "tecnologia",
    "userId": 1,
    "author": {
      "id": 1,
      "name": "João Silva"
    },
    "commentsCount": 0,
    "likesCount": 0,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

💾 **Copie o ID do tópico (1) para usar nos próximos testes!**

---

### 3.2 Listar Todos os Tópicos

**Endpoint:** `GET /api/topics`

**Com paginação:**
```bash
curl -X GET "http://localhost:3000/api/topics?page=1&limit=10" \
  -H "Content-Type: application/json"
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Topics retrieved successfully",
  "data": {
    "topics": [
      {
        "id": 1,
        "title": "O futuro da IA",
        "description": "...",
        "category": "tecnologia",
        "userId": 1,
        "author": {
          "id": 1,
          "name": "João Silva"
        },
        "commentsCount": 0,
        "likesCount": 0,
        "createdAt": "2024-01-15T10:30:00Z",
        "updatedAt": "2024-01-15T10:30:00Z"
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  }
}
```

---

### 3.3 Obter Tópico por ID

**Endpoint:** `GET /api/topics/:id`

**cURL:**
```bash
curl -X GET http://localhost:3000/api/topics/1 \
  -H "Content-Type: application/json"
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Topic retrieved successfully",
  "data": {
    "id": 1,
    "title": "O futuro da IA",
    "description": "...",
    "category": "tecnologia",
    "userId": 1,
    "author": {
      "id": 1,
      "name": "João Silva"
    },
    "commentsCount": 0,
    "likesCount": 0,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3.4 Atualizar Tópico

**Endpoint:** `PUT /api/topics/:id`

**cURL:**
```bash
curl -X PUT http://localhost:3000/api/topics/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "title": "O futuro da IA - Atualizado",
    "description": "Descrição atualizada do tópico",
    "category": "tecnologia-avançada"
  }'
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Topic updated successfully",
  "data": { /* tópico atualizado */ }
}
```

---

### 3.5 Deletar Tópico

**Endpoint:** `DELETE /api/topics/:id`

**cURL:**
```bash
curl -X DELETE http://localhost:3000/api/topics/1 \
  -H "Authorization: Bearer SEU_TOKEN"
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Topic deleted successfully",
  "data": null
}
```

---

### 3.6 Curtir Tópico

**Endpoint:** `POST /api/topics/:id/like`

**cURL:**
```bash
curl -X POST http://localhost:3000/api/topics/1/like \
  -H "Authorization: Bearer SEU_TOKEN"
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Topic liked successfully",
  "data": null
}
```

---

### 3.7 Descurtir Tópico

**Endpoint:** `DELETE /api/topics/:id/like`

**cURL:**
```bash
curl -X DELETE http://localhost:3000/api/topics/1/like \
  -H "Authorization: Bearer SEU_TOKEN"
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Like removed successfully",
  "data": null
}
```

---

## 💬 4. Comentários

### 4.1 Criar Comentário

**Endpoint:** `POST /api/topics/:id/comments`

**cURL:**
```bash
curl -X POST http://localhost:3000/api/topics/1/comments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "content": "Que discussão interessante! Concordo com sua perspectiva sobre o futuro da IA."
  }'
```

**Resposta (201):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Comment created successfully",
  "data": {
    "id": 1,
    "content": "Que discussão interessante!...",
    "topicId": 1,
    "userId": 1,
    "author": {
      "id": 1,
      "name": "João Silva"
    },
    "createdAt": "2024-01-15T10:45:00Z",
    "updatedAt": "2024-01-15T10:45:00Z"
  }
}
```

---

### 4.2 Listar Comentários

**Endpoint:** `GET /api/topics/:id/comments`

**Com paginação:**
```bash
curl -X GET "http://localhost:3000/api/topics/1/comments?page=1&limit=10" \
  -H "Content-Type: application/json"
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Comments retrieved successfully",
  "data": {
    "comments": [
      {
        "id": 1,
        "content": "Que discussão interessante!...",
        "topicId": 1,
        "userId": 1,
        "author": {
          "id": 1,
          "name": "João Silva"
        },
        "createdAt": "2024-01-15T10:45:00Z",
        "updatedAt": "2024-01-15T10:45:00Z"
      }
    ],
    "pagination": {
      "total": 1,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  }
}
```

---

## ⭐ 5. Recomendações

### 5.1 Obter Tópicos Recomendados

**Endpoint:** `GET /api/recommendations`

**cURL:**
```bash
curl -X GET "http://localhost:3000/api/recommendations?limit=10" \
  -H "Authorization: Bearer SEU_TOKEN"
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Recommendations retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "O futuro da IA",
      "description": "...",
      "category": "tecnologia",
      "userId": 1,
      "author": {
        "id": 1,
        "name": "João Silva"
      },
      "commentsCount": 1,
      "likesCount": 1,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

## 💚 6. Health Check

### 6.1 Verificar Status do Servidor

**Endpoint:** `GET /health`

**cURL:**
```bash
curl http://localhost:3000/health
```

**Resposta (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## 🔴 7. Testes de Erro

### 7.1 Erro 400 - Validação (Email inválido)

**cURL:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João",
    "email": "email-invalido",
    "password": "123456"
  }'
```

**Resposta (400):**
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation error",
  "details": [
    {
      "field": "email",
      "message": "\"email\" must be a valid email"
    }
  ]
}
```

---

### 7.2 Erro 401 - Sem Autenticação

**cURL:**
```bash
curl -X GET http://localhost:3000/api/users/profile
```

**Resposta (401):**
```json
{
  "success": false,
  "statusCode": 401,
  "message": "Authorization header is missing"
}
```

---

### 7.3 Erro 404 - Recurso Não Encontrado

**cURL:**
```bash
curl -X GET http://localhost:3000/api/topics/999
```

**Resposta (404):**
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Topic not found"
}
```

---

### 7.4 Erro 409 - Email Duplicado

**cURL:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Outro usuário",
    "email": "joao@example.com",
    "password": "123456"
  }'
```

**Resposta (409):**
```json
{
  "success": false,
  "statusCode": 409,
  "message": "A record with this email already exists"
}
```

---

## 📋 Checklist de Testes

- [ ] Registrar usuário
- [ ] Fazer login
- [ ] Obter perfil do usuário
- [ ] Atualizar perfil
- [ ] Criar tópico
- [ ] Listar tópicos
- [ ] Obter tópico específico
- [ ] Atualizar tópico
- [ ] Curtir tópico
- [ ] Criar comentário
- [ ] Listar comentários
- [ ] Obter recomendações
- [ ] Testar erro 400 (validação)
- [ ] Testar erro 401 (sem token)
- [ ] Testar erro 404 (não encontrado)
- [ ] Testar erro 409 (conflito)

---

## 💡 Dicas

1. **Sempre copie o token** ao registrar/fazer login
2. **Use o token nos headers protegidos**: `Authorization: Bearer TOKEN`
3. **Teste os erros** para garantir que a API valida corretamente
4. **Use Postman** para uma experiência melhor com muitos testes
5. **Leia os logs** do servidor para debug

---

**Boa sorte nos testes! 🚀**
