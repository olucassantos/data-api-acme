const db = require('../models');
const { validationResult } = require('express-validator');

exports.criarUsuario = async (req, res) => {
    const erros = validationResult(req);

    if (!erros.isEmpty()) {
        return res.status(400).json({ erros: erros.array() });
    }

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
