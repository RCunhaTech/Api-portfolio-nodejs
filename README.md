# API Backend - Portfólio Pessoal

Uma API RESTful desenvolvida em Node.js com Express para gerenciar um sistema de portfólio pessoal, incluindo usuários, perfis, projetos, tecnologias, ferramentas, categorias e posts.

## 🚀 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **SQLite3** - Banco de dados
- **JWT** - Autenticação via tokens
- **Bcrypt** - Criptografia de senhas
- **Multer** - Upload de arquivos
- **CORS** - Controle de acesso entre origens
- **Dotenv** - Gerenciamento de variáveis de ambiente

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

## ⚙️ Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd backend-portfolio-pessoal-public
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
```env
PORT=3000
JWT_SECRET=seu_jwt_secret_aqui
```

4. Inicie o servidor:
```bash
# Desenvolvimento
npm run dev

# Produção
npm start
```

O servidor estará rodando em `http://localhost:3000`

## 🔐 Autenticação

A API utiliza JWT (JSON Web Tokens) para autenticação. O token deve ser enviado no header `Authorization` das requisições protegidas.

**Nota:** Atualmente, o middleware de autenticação está comentado no arquivo de rotas principais, então a maioria dos endpoints está acessível sem autenticação.

## 📚 Endpoints da API

### 🔑 Autenticação

#### POST /auth/login
Autentica um usuário e retorna um token JWT.

**Body:**
```json
{
  "email": "usuario@email.com",
  "password": "senha123"
}
```

**Resposta de Sucesso (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 👥 Usuários

#### POST /users
Cria um novo usuário.

**Body:**
```json
{
  "name": "Nome do Usuário",
  "email": "usuario@email.com",
  "password": "senha123"
}
```

#### GET /users
Retorna todos os usuários (sem senhas).

#### GET /users/:id
Retorna um usuário específico por ID.

#### PUT /users/:id
Atualiza um usuário existente.

#### DELETE /users/:id
Remove um usuário.

### 👤 Perfis

#### POST /profiles
Cria um novo perfil.

#### GET /profiles
Retorna todos os perfis.

#### GET /profiles/:id
Retorna um perfil específico por ID.

#### PUT /profiles/:id
Atualiza um perfil existente.

#### DELETE /profiles/:id
Remove um perfil.

### 🚀 Projetos

#### POST /projects
Cria um novo projeto.

#### GET /projects
Retorna todos os projetos.

#### GET /projects/:id
Retorna um projeto específico por ID.

#### PUT /projects/:id
Atualiza um projeto existente.

#### DELETE /projects/:id
Remove um projeto.

### 💻 Tecnologias

#### GET /technologies
Retorna todas as tecnologias.

#### POST /technologies
Cria uma nova tecnologia.

#### GET /technologies/:id
Retorna uma tecnologia específica por ID.

#### PUT /technologies/:id
Atualiza uma tecnologia existente.

#### DELETE /technologies/:id
Remove uma tecnologia.

### 🛠️ Ferramentas

#### GET /tools
Retorna todas as ferramentas.

#### GET /tools/:id
Retorna uma ferramenta específica por ID.

#### POST /tools
Cria uma nova ferramenta.

#### PUT /tools/:id
Atualiza uma ferramenta existente.

#### DELETE /tools/:id
Remove uma ferramenta.

### 📂 Categorias

#### GET /categories
Retorna todas as categorias.

#### GET /categories/:id
Retorna uma categoria específica por ID.

#### POST /categories
Cria uma nova categoria.

#### PUT /categories/:id
Atualiza uma categoria existente.

#### DELETE /categories/:id
Remove uma categoria.

### 📝 Posts

#### GET /posts
Retorna todos os posts.

#### GET /posts/:id
Retorna um post específico por ID.

#### POST /posts
Cria um novo post.

#### PUT /posts/:id
Atualiza um post existente.

#### DELETE /posts/:id
Remove um post.

### 📷 Upload de Imagens

#### POST /posts/:id/upload-image
Faz upload de uma imagem destacada para um post específico.

**Configurações de Upload:**
- Tipos aceitos: PNG, JPEG, JPG
- Tamanho máximo: 5MB
- Campo do formulário: `featuredImage`

**Headers:**
```
Content-Type: multipart/form-data
```

## 📁 Estrutura do Projeto

```
├── src/
│   ├── controllers/          # Controladores da aplicação
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   ├── profile.controller.js
│   │   ├── project.controller.js
│   │   ├── technology.controller.js
│   │   ├── tool.controller.js
│   │   ├── category.controller.js
│   │   └── post.controller.js
│   ├── routes/               # Definição das rotas
│   │   ├── main.routes.js
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   ├── profile.routes.js
│   │   ├── project.routes.js
│   │   ├── technology.routes.js
│   │   ├── tool.routes.js
│   │   ├── category.routes.js
│   │   ├── post.routes.js
│   │   └── upload.post.routes.js
│   ├── middlewares/          # Middlewares customizados
│   │   └── authenticateToken.js
│   ├── utils/                # Utilitários
│   │   └── generate-token.js
│   └── db/                   # Configuração do banco
│       └── database.js
├── uploads/                  # Diretório para arquivos enviados
├── database.sqlite          # Banco de dados SQLite
├── index.js                 # Arquivo principal
└── package.json            # Dependências e scripts
```

## 🗄️ Banco de Dados

A aplicação utiliza SQLite como banco de dados. O arquivo `database.sqlite` é criado automaticamente na raiz do projeto.

## 📤 Arquivos Estáticos

Os arquivos enviados são armazenados no diretório `uploads/` e podem ser acessados via:
```
GET /uploads/nome-do-arquivo.ext
```

## 🔒 Segurança

- Senhas são criptografadas usando bcrypt
- Tokens JWT com expiração de 10 minutos (600 segundos)
- Validação de tipos de arquivo para uploads
- Limite de tamanho para uploads (5MB)

## 🚨 Códigos de Status HTTP

- `200` - Sucesso
- `201` - Criado com sucesso
- `400` - Erro de validação/dados inválidos
- `401` - Não autorizado
- `404` - Recurso não encontrado
- `500` - Erro interno do servidor

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença ISC.