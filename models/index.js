const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'postgres',
        logging: false
    }
);

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Importa os modelos
db.Usuario = require('./Usuario')(sequelize, Sequelize);
db.Curtida = require('./Curtida')(sequelize, Sequelize);

// Relacionamento: Um usuário pode curtir vários outros
db.Usuario.belongsToMany(db.Usuario, {
    through: db.Curtida,
    as: 'curtidos',
    foreignKey: 'deId',
    otherKey: 'paraId'
});

module.exports = db;
