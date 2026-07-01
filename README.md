# 🟢 Node + Express + MongoDB Labs

Projeto de estudos práticos com Node.js, Express e MongoDB Atlas.  
Desenvolvido durante o curso de Node.js — explorando rotas, modelos com Mongoose, views com EJS e conexão com banco de dados na nuvem.

---

## 🚀 Tecnologias utilizadas

- [Node.js](https://nodejs.org/)
- [Express 5](https://expressjs.com/)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [Mongoose](https://mongoosejs.com/)
- [EJS](https://ejs.co/) — template engine
- [dotenv](https://github.com/motdotla/dotenv)
- [Nodemon](https://nodemon.io/) — hot reload em desenvolvimento

---

## 📁 Estrutura do projeto

├── modules/
│   └── express.js       # Configuração do servidor Express e rotas
├── src/
│   ├── database/
│   │   └── connect.js   # Conexão com MongoDB Atlas
│   └── models/
│       └── user.model.js # Schema Mongoose de usuário
├── index.js             # Entry point da aplicação
├── person.js            # Exemplo de modelo/entidade
├── .env                 # Variáveis de ambiente (não versionado)
└── package.json


----

---

## ⚙️ Como rodar o projeto

### Pré-requisitos

- Node.js instalado
- Conta no [MongoDB Atlas](https://www.mongodb.com/atlas) com um cluster criado

### 1. Clone o repositório

```bash
git clone https://github.com/isbeli/Node-express-mongodb-labs.git
cd Node-express-mongodb-labs
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
MONGO_URI=mongodb+srv://<usuario>:<senha>@<cluster>.mongodb.net/<database>
```

### 4. Inicie o servidor em desenvolvimento

```bash
npm run start:dev
```

O servidor estará disponível em: `http://localhost:3000`

---

## 📡 Rotas disponíveis

| Método  | Rota     | Descrição                    |
|-------- |----------|----------------------------- |
| GET     | /home    | Página de boas-vindas        |
| GET     | /users   | Lista de usuários (JSON)     |
| POST    | /users   | Cria um novo usuário         |
| PATCH   | /users   | Atualiza elemento do user    |
| DELETE  | /users   | Elimina um novo usuário      |

---

## 📝 Aprendizados do projeto

- Configuração de servidor com Express
- Conexão com MongoDB Atlas via Mongoose
- Criação de schemas e models
- Definição de rotas REST
- Uso de variáveis de ambiente com dotenv
- Renderização de views com EJS

---

## 👩‍💻 Autora

**Isbeli** — [@isbeli](https://github.com/isbeli)
