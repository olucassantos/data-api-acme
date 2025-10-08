const db = require('../models');

exports.curtirUsuario = async (req, res) => {
    const { deId, paraId } = req.body;

    if (deId === paraId) {
        return res.status(400).json({ erro: 'Não pode curtir a si mesmo' });
    }

    try {
        const curtidaExistente = await db.Curtida.findOne({ where: { deId, paraId } });

        if (curtidaExistente) {
        return res.status(400).json({ erro: 'Curtida já existe' });
        }

        const curtida = await db.Curtida.create({ deId, paraId });
        res.status(201).json(curtida);
    } catch (error) {
        res.status(400).json({ erro: 'Erro ao curtir', detalhes: error });
    }
};

exports.listarCurtidas = async (req, res) => {
    const curtidas = await db.Curtida.findAll();
    res.json(curtidas);
};
