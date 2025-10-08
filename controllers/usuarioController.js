const db = require('../models');

exports.criarUsuario = async (req, res) => {
    try {
        const usuario = await db.Usuario.create(req.body);
        res.status(201).json(usuario);
    } catch (error) {
        res.status(400).json({ erro: 'Erro ao criar usuário', detalhes: error });
    }
};

exports.listarUsuarios = async (req, res) => {
    const usuarios = await db.Usuario.findAll();
    res.json(usuarios);
};
