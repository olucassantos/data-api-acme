const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const app = express();

dotenv.config();
const db = require('./models');

const usuarioRoutes = require('./routes/usuarioRoutes');
const curtidaRoutes = require('./routes/curtidaRoutes');

app.use(cors());
app.use(express.json());

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/curtidas', curtidaRoutes);

// Sincroniza com o banco e inicia o servidor
const PORT = process.env.PORT || 3000;
db.sequelize.sync().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    });
});
