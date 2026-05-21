# 📚 TopicLoop API - Documentação Completa

## 🌐 Base URL

```
http://localhost:3000/api
```

## 🔐 Autenticação

Todos os endpoints protegidos requerem um token JWT no header:

```
Authorization: Bearer {seu_token_aqui}
```

---

## 🔑 Autenticação (Authentication)

### 📝 Registrar novo usuário

**Endpoint:** `POST /auth/register`

**Tipo:** Público

**Body:**
```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha123"
}
```

**Validações:**
- `name`: mínimo 2 caracteres, máximo 100
- `email`: formato válido de email
- `password`: mínimo 6 caracteres, máximo 50

**Response (201):**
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

**Erros:**
- `400` - Validação falhou
- `409` - Email já cadastrado

---

### 🔓 Login

**Endpoint:** `POST /auth/login`

**Tipo:** Público

**Body:**
```json
{
  "email": "joao@example.com",
  "password": "senha123"
}
```

**Response (200):**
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

**Erros:**
- `400` - Validação falhou
- `401` - Email ou senha incorretos

---

## 👤 Usuários (Users)

### 📊 Obter perfil do usuário autenticado

**Endpoint:** `GET /users/profile`

**Tipo:** Protegido (requer JWT)

**Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Profile retrieved successfully",
  "data": {
    "id": 1,
    "name": "João Silva",
    "email": "joao@example.com",
    "interests": ["tecnologia", "games"],
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### ✏️ Atualizar perfil do usuário

**Endpoint:** `PUT /users/profile`

**Tipo:** Protegido (requer JWT)

**Body (todos opcionais):**
```json
{
  "name": "João Silva Updated",
  "interests": ["tecnologia", "games", "música"]
}
```

**Validações:**
- `name`: mínimo 2 caracteres
- `interests`: deve ser um array de strings

**Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Profile updated successfully",
  "data": {
    "id": 1,
    "name": "João Silva Updated",
    "email": "joao@example.com",
    "interests": ["tecnologia", "games", "música"],
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 🔍 Obter usuário por ID

**Endpoint:** `GET /users/:id`

**Tipo:** Protegido (requer JWT)

**Parâmetros:**
- `id` (path): ID do usuário

**Response (200):**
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

## 📖 Tópicos (Topics)

### ✨ Criar novo tópico

**Endpoint:** `POST /topics`

**Tipo:** Protegido (requer JWT)

**Body:**
```json
{
  "title": "O futuro da IA",
  "description": "Qual é o futuro da inteligência artificial nos próximos 10 anos?",
  "category": "tecnologia"
}
```

**Validações:**
- `title`: mínimo 3, máximo 200 caracteres
- `description`: mínimo 10, máximo 5000 caracteres
- `category`: mínimo 2 caracteres

**Response (201):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Topic created successfully",
  "data": {
    "id": 5,
    "title": "O futuro da IA",
    "description": "Qual é o futuro da inteligência artificial nos próximos 10 anos?",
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

### 📚 Listar todos os tópicos

**Endpoint:** `GET /topics`

**Tipo:** Público

**Parâmetros Query:**
- `page` (opcional): número da página (padrão: 1)
- `limit` (opcional): itens por página (padrão: 10)

**Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Topics retrieved successfully",
  "data": {
    "topics": [
      {
        "id": 5,
        "title": "O futuro da IA",
        "description": "...",
        "category": "tecnologia",
        "userId": 1,
        "author": {
          "id": 1,
          "name": "João Silva"
        },
        "commentsCount": 3,
        "likesCount": 12,
        "createdAt": "2024-01-15T10:30:00Z",
        "updatedAt": "2024-01-15T10:30:00Z"
      }
    ],
    "pagination": {
      "total": 50,
      "page": 1,
      "limit": 10,
      "pages": 5
    }
  }
}
```

---

### 🔎 Obter tópico por ID

**Endpoint:** `GET /topics/:id`

**Tipo:** Público

**Parâmetros:**
- `id` (path): ID do tópico

**Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Topic retrieved successfully",
  "data": {
    "id": 5,
    "title": "O futuro da IA",
    "description": "...",
    "category": "tecnologia",
    "userId": 1,
    "author": {
      "id": 1,
      "name": "João Silva"
    },
    "commentsCount": 3,
    "likesCount": 12,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

**Erros:**
- `404` - Tópico não encontrado

---

### 🔄 Atualizar tópico

**Endpoint:** `PUT /topics/:id`

**Tipo:** Protegido (requer JWT)

**Parâmetros:**
- `id` (path): ID do tópico

**Body (todos opcionais):**
```json
{
  "title": "O futuro da IA - Atualizado",
  "description": "Descrição atualizada...",
  "category": "tecnologia-avançada"
}
```

**Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Topic updated successfully",
  "data": { /* tópico atualizado */ }
}
```

**Erros:**
- `403` - Você não pode atualizar este tópico
- `404` - Tópico não encontrado

---

### 🗑️ Deletar tópico

**Endpoint:** `DELETE /topics/:id`

**Tipo:** Protegido (requer JWT)

**Parâmetros:**
- `id` (path): ID do tópico

**Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Topic deleted successfully",
  "data": null
}
```

**Erros:**
- `403` - Você não pode deletar este tópico
- `404` - Tópico não encontrado

---

### ❤️ Curtir tópico

**Endpoint:** `POST /topics/:id/like`

**Tipo:** Protegido (requer JWT)

**Parâmetros:**
- `id` (path): ID do tópico

**Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Topic liked successfully",
  "data": null
}
```

**Erros:**
- `404` - Tópico não encontrado

---

### 💔 Descurtir tópico

**Endpoint:** `DELETE /topics/:id/like`

**Tipo:** Protegido (requer JWT)

**Parâmetros:**
- `id` (path): ID do tópico

**Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Like removed successfully",
  "data": null
}
```

---

## 💬 Comentários (Comments)

### 📝 Criar comentário em um tópico

**Endpoint:** `POST /topics/:id/comments`

**Tipo:** Protegido (requer JWT)

**Parâmetros:**
- `id` (path): ID do tópico

**Body:**
```json
{
  "content": "Concordo totalmente com essa visão!"
}
```

**Validações:**
- `content`: mínimo 1, máximo 5000 caracteres

**Response (201):**
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Comment created successfully",
  "data": {
    "id": 12,
    "content": "Concordo totalmente com essa visão!",
    "topicId": 5,
    "userId": 2,
    "author": {
      "id": 2,
      "name": "Maria Santos"
    },
    "createdAt": "2024-01-15T11:45:00Z",
    "updatedAt": "2024-01-15T11:45:00Z"
  }
}
```

**Erros:**
- `404` - Tópico não encontrado

---

### 📖 Listar comentários de um tópico

**Endpoint:** `GET /topics/:id/comments`

**Tipo:** Público

**Parâmetros:**
- `id` (path): ID do tópico
- `page` (query, opcional): número da página (padrão: 1)
- `limit` (query, opcional): itens por página (padrão: 10)

**Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Comments retrieved successfully",
  "data": {
    "comments": [
      {
        "id": 12,
        "content": "Concordo totalmente!",
        "topicId": 5,
        "userId": 2,
        "author": {
          "id": 2,
          "name": "Maria Santos"
        },
        "createdAt": "2024-01-15T11:45:00Z",
        "updatedAt": "2024-01-15T11:45:00Z"
      }
    ],
    "pagination": {
      "total": 5,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  }
}
```

---

## 🎯 Recomendações (Recommendations)

### ⭐ Obter tópicos recomendados

**Endpoint:** `GET /recommendations`

**Tipo:** Protegido (requer JWT)

**Parâmetros Query:**
- `limit` (opcional): quantidade de recomendações (padrão: 10)

**Descrição:**
Retorna tópicos baseados nos interesses do usuário autenticado. Se o usuário não tem interesses configurados, retorna os tópicos mais recentes.

**Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Recommendations retrieved successfully",
  "data": [
    {
      "id": 5,
      "title": "O futuro da IA",
      "description": "...",
      "category": "tecnologia",
      "userId": 1,
      "author": {
        "id": 1,
        "name": "João Silva"
      },
      "commentsCount": 3,
      "likesCount": 12,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

## 🏥 Health Check

### Verificar status do servidor

**Endpoint:** `GET /health`

**Tipo:** Público

**Response (200):**
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## 🔴 Códigos de Erro

| Código | Descrição |
|--------|-----------|
| `200` | OK - Requisição bem-sucedida |
| `201` | Created - Recurso criado com sucesso |
| `400` | Bad Request - Dados inválidos |
| `401` | Unauthorized - Token inválido ou ausente |
| `403` | Forbidden - Não tem permissão |
| `404` | Not Found - Recurso não encontrado |
| `409` | Conflict - Email já cadastrado |
| `500` | Internal Server Error - Erro no servidor |

---

## 📋 Formato de Resposta Padrão

### Sucesso
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Descrição da ação",
  "data": { /* dados */ }
}
```

### Erro
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Descrição do erro",
  "details": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

---

## 🧪 Exemplos com cURL

### Registrar usuário
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

### Fazer login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

### Criar tópico (substituir TOKEN)
```bash
curl -X POST http://localhost:3000/api/topics \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "title": "Novo tópico",
    "description": "Descrição do tópico",
    "category": "tecnologia"
  }'
```

### Listar tópicos
```bash
curl -X GET "http://localhost:3000/api/topics?page=1&limit=10" \
  -H "Content-Type: application/json"
```

### Obter perfil do usuário (substituir TOKEN)
```bash
curl -X GET http://localhost:3000/api/users/profile \
  -H "Authorization: Bearer TOKEN"
```

---

## 📞 Suporte

Para dúvidas sobre a API, consulte:
- README.md
- SETUP.md
- Código-fonte em `src/`

---

**Desenvolvido com ❤️ para TopicLoop**
