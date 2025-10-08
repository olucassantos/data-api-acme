# 📡 API de Usuários e Curtidas

Uma API RESTful feita com Node.js, Express e PostgreSQL que permite:
- Criar e listar usuários
- Realizar curtidas entre usuários
- Listar curtidas

---

## 🚀 Tecnologias utilizadas

- Node.js
- Express.js
- PostgreSQL
- Sequelize (ORM)
- dotenv (variáveis de ambiente)
- cors (habilitar requisições externas)

---

## 📁 Estrutura do Projeto

data-api-acme/
├── controllers/
│ ├── usuarioController.js
│ └── curtidaController.js
├── models/
│ ├── index.js
│ ├── Usuario.js
│ └── Curtida.js
├── routes/
│ ├── usuarioRoutes.js
│ └── curtidaRoutes.js
├── .env
├── index.js
├── package.json
└── README.md

yaml
Copiar código

---

## ⚙️ Configuração

### 1. Clone o projeto

```bash
git clone https://github.com/seu-usuario/data-api-acme.git
cd data-api-acme
2. Instale as dependências
bash
Copiar código
npm install
3. Configure o banco de dados PostgreSQL
Crie um banco chamado minha_api.

No terminal ou no pgAdmin:

sql
Copiar código
CREATE DATABASE minha_api;
4. Crie o arquivo .env
env
Copiar código
DB_HOST=localhost
DB_USER=postgres
DB_PASS=sua_senha
DB_NAME=minha_api
DB_PORT=5432
PORT=3000
▶️ Executar o projeto
bash
Copiar código
node index.js
Se tudo estiver certo, verá:

less
Copiar código
🚀 Servidor rodando em http://localhost:3000
🧪 Endpoints
🔹 Criar usuário
POST /api/usuarios

json
Copiar código
{
  "nome": "João",
  "email": "joao@email.com"
}
🔹 Listar usuários
GET /api/usuarios

🔹 Curtir outro usuário
POST /api/curtidas

json
Copiar código
{
  "deId": 1,
  "paraId": 2
}
🔹 Listar curtidas
GET /api/curtidas

✅ Validação de dados (opcional)
Para garantir que apenas dados válidos sejam aceitos, recomendamos instalar e configurar:

bash
Copiar código
npm install express-validator
Exemplo de uso está nos arquivos de rota.

📦 Futuras melhorias
Autenticação com JWT

Curtidas mútuas (tipo match)

Notificações em tempo real com WebSockets

Deploy em Render, Railway ou Vercel

🧑‍💻 Autor
Feito por [Seu Nome] — projeto de aprendizado de Node.js + PostgreSQL + Sequelize
Contato: [seuemail@email.com]

yaml
Copiar código

---

Se quiser **baixar esse README como arquivo**:

1. Copie o conteúdo acima para um arquivo chamado `README.md`
2. Ou posso te gerar um `.zip` com o projeto base + README

Quer que eu crie esse `.zip` ou suba isso para um repositório GitHub?