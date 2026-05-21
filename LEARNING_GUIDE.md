# 🎓 Guia de Aprendizado - TopicLoop Backend

Este guia ajuda você a entender e dominar o backend do TopicLoop.

---

## 📚 Aprenda em 3 Níveis

### Nível 1: Iniciante (Primeiras 2 horas)

**Objetivo:** Entender como funciona e ter tudo rodando

1. **Leia:**
   - `README.md` - Visão geral
   - `QUICK_START.md` - Setup rápido

2. **Faça:**
   - Execute os 3 comandos de início rápido
   - Teste GET /health no navegador
   - Registre um usuário (POST /api/auth/register)

3. **Resultado:**
   - ✅ Backend rodando
   - ✅ Entende o que é REST API
   - ✅ Sabe como chamar endpoints

---

### Nível 2: Intermediário (Próximas 4 horas)

**Objetivo:** Usar a API e entender o código

1. **Leia:**
   - `API_DOCUMENTATION.md` - Todos os endpoints
   - `ARCHITECTURE.md` - Como está organizado
   - Código em `src/controllers/`

2. **Faça:**
   - Teste todos os endpoints (use TESTING_GUIDE.md)
   - Crie tópicos, comentários, likes
   - Leia um controller inteiro (ex: topicController.js)

3. **Resultado:**
   - ✅ Conhece todos os endpoints
   - ✅ Entende o fluxo da API
   - ✅ Consegue entender código Express

---

### Nível 3: Avançado (Próximas 10 horas)

**Objetivo:** Poder customizar e estender

1. **Leia:**
   - Todo o código em `src/`
   - `ARCHITECTURE.md` (aprofundado)
   - Documentação do Prisma

2. **Faça:**
   - Adicione um novo endpoint
   - Modifique um endpoint existente
   - Entenda o schema Prisma (prisma/schema.prisma)
   - Crie uma migration

3. **Resultado:**
   - ✅ Consegue modificar o código
   - ✅ Entende toda a arquitetura
   - ✅ Pode adicionar novas features

---

## 🗺️ Mapa de Aprendizado Detalhado

### Semana 1: Fundamentos

**Dia 1 - Setup e Conceitos**
- [ ] Instalar Node.js e PostgreSQL (ou usar Docker)
- [ ] Fazer o setup (SETUP.md)
- [ ] Entender o que é REST API
- [ ] Entender o que é JWT

**Dia 2 - Explorar a API**
- [ ] Testar todos os endpoints
- [ ] Usar Postman ou cURL
- [ ] Criar usuário → Tópico → Comentário
- [ ] Entender fluxo de autenticação

**Dia 3 - Estrutura do Código**
- [ ] Ler ARCHITECTURE.md
- [ ] Explorar pasta src/
- [ ] Entender: Controllers → Services → Prisma
- [ ] Identificar padrões de código

**Dia 4-5 - Primeira Customização**
- [ ] Adicionar um novo campo a um modelo
- [ ] Criar uma migration
- [ ] Modificar um endpoint
- [ ] Testar as mudanças

---

### Semana 2+: Aprofundamento

**Conhecimento Profundo**
- [ ] Entender JWT a fundo
- [ ] Bcrypt: como funciona hash
- [ ] Prisma ORM: queries avançadas
- [ ] Middleware: padrões e boas práticas
- [ ] Validação: Joi schemas

**Novas Features**
- [ ] Implementar novo endpoint
- [ ] Adicionar novo modelo
- [ ] Escrever testes
- [ ] Otimizar queries

**Produção**
- [ ] Entender deployment
- [ ] Variáveis de ambiente
- [ ] Logging e monitoring
- [ ] Performance

---

## 🎯 Recursos por Tópico

### REST API
- [ ] Entender GET, POST, PUT, DELETE
- [ ] Status codes HTTP (200, 201, 400, 401, 404, 500)
- [ ] Headers e Body
- [ ] Query parameters vs Path parameters

**Recursos:**
- `API_DOCUMENTATION.md` - Exemplos práticos
- `TESTING_GUIDE.md` - Testes com cURL

---

### Autenticação JWT
- [ ] O que é JWT
- [ ] Como funciona token
- [ ] Refresh tokens vs Access tokens
- [ ] Segurança de tokens

**Arquivos:**
- `src/utils/jwt.js` - Implementação
- `src/middlewares/authenticate.js` - Uso do token

---

### Banco de Dados
- [ ] Entender relações (1:N, N:M)
- [ ] Foreign keys
- [ ] Migrations
- [ ] Queries com Prisma

**Arquivos:**
- `prisma/schema.prisma` - Schema
- `src/services/` - Exemplos de queries

---

### Validação
- [ ] Joi schemas
- [ ] Validação em múltiplos níveis
- [ ] Mensagens de erro
- [ ] Tipos de erro (400, 401, 404, 409)

**Arquivos:**
- `src/validators/` - Schemas Joi
- `src/middlewares/validateRequest.js` - Middleware

---

### Segurança
- [ ] Bcrypt para senhas
- [ ] CORS
- [ ] SQL Injection (prevenção com Prisma)
- [ ] XSS prevention
- [ ] CSRF tokens

**Arquivos:**
- `src/utils/password.js` - Bcrypt
- `src/app.js` - CORS setup

---

## 🔬 Exercícios Práticos

### Exercício 1: Entender um endpoint
1. Escolha um endpoint (ex: POST /api/topics)
2. Rastreie o fluxo:
   - Route → Controller → Service → Prisma → Database
3. Entenda cada parte

### Exercício 2: Adicionar um campo
1. Modifique `prisma/schema.prisma`
2. Crie uma migration: `npm run migrate`
3. Atualize o validator
4. Atualize o controller e service
5. Teste o novo campo

### Exercício 3: Novo endpoint
1. Crie um novo arquivo em `src/services/`
2. Implemente a lógica
3. Crie um controller em `src/controllers/`
4. Adicione rota em `src/routes/`
5. Registre a rota em `src/app.js`
6. Teste com cURL

### Exercício 4: Tratamento de erro
1. Tente quebrar um endpoint
2. Observe a resposta de erro
3. Leia `src/utils/errors.js`
4. Entenda como erros são tratados

### Exercício 5: Testes
1. Abra `src/__tests__/example.test.js`
2. Escreva um teste simples
3. Execute: `npm test`
4. Entenda como testar

---

## 📖 Documentação Recomendada

### Entender Express.js
- [Express.js Documentation](https://expressjs.com/)
- Rotas, middlewares, erro handling

### Entender Prisma
- [Prisma Documentation](https://www.prisma.io/docs/)
- Schema, queries, migrations

### Entender JWT
- [JWT.io](https://jwt.io/)
- Como funcionam tokens

### Entender Joi
- [Joi Documentation](https://joi.dev/)
- Schemas de validação

---

## 💻 Workflow de Desenvolvimento

### Adicionar uma Feature

1. **Planejamento:**
   - O que precisa fazer?
   - Quais dados envolvem?
   - Quais endpoints?

2. **Design:**
   - Modifique o schema (se necessário)
   - Desenhe o fluxo
   - Defina validações

3. **Implementação:**
   - Crie a migration
   - Implemente service
   - Implemente controller
   - Adicione rotas

4. **Testes:**
   - Teste com cURL
   - Teste casos de erro
   - Teste validações

5. **Refatoração:**
   - Limpe o código
   - Remova duplicação
   - Otimize queries

---

## 🚀 Roadmap de Aprendizado Prático

**Semana 1:**
- ✅ Instale e rode o projeto
- ✅ Teste todos os endpoints
- ✅ Entenda a estrutura

**Semana 2:**
- ✅ Leia todo o código
- ✅ Modifique um endpoint
- ✅ Adicione um novo campo

**Semana 3:**
- ✅ Crie um novo endpoint
- ✅ Escreva testes
- ✅ Otimize uma query

**Semana 4:**
- ✅ Implemente uma feature complexa
- ✅ Configure deployment
- ✅ Deploy para produção

---

## 🎓 Conceitos Importantes

### MVC Architecture
- **Model:** Dados (Prisma)
- **View:** Resposta HTTP (JSON)
- **Controller:** Lógica de requisição

### Separation of Concerns
- Controllers: HTTP
- Services: Negócio
- Validators: Validação
- Utils: Funções

### DRY (Don't Repeat Yourself)
- Reutilize services
- Reutilize validators
- Reutilize utils

### Error Handling
- Try/catch
- Middleware global
- Status codes corretos

---

## 🔍 Debugging

### Ver logs do servidor
```
npm run dev
```
Os logs aparecem no terminal

### Usar Prisma Studio
```
npm run prisma:studio
```
Interface gráfica do banco

### Usar Postman
- Crie collections
- Salve requests
- Teste diferentes cenários

---

## ✅ Checklist de Aprendizado

- [ ] Entendo o que é REST API
- [ ] Sei como funciona JWT
- [ ] Consigo testar endpoints com cURL
- [ ] Entendo a estrutura do projeto
- [ ] Consigo ler um controller
- [ ] Consigo ler um service
- [ ] Entendo Prisma schema
- [ ] Consigo criar uma migration
- [ ] Consigo adicionar um novo campo
- [ ] Consigo criar um novo endpoint
- [ ] Consigo tratador erros
- [ ] Consigo validar dados
- [ ] Entendo middleware
- [ ] Consigo fazer testes
- [ ] Consigo fazer deploy

---

## 🎯 Objetivo Final

Depois de passar por este roteiro, você será capaz de:

✅ Entender e usar toda a API
✅ Modificar endpoints existentes
✅ Criar novos endpoints
✅ Adicionar novas features
✅ Fazer deploy para produção
✅ Ensinar para outras pessoas

---

**Boa sorte na sua jornada de aprendizado! 🚀**

