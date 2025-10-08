const { body } = require('express-validator');
const express = require('express');
const router = express.Router();
const controller = require('../controllers/usuarioController');

router.post(
    '/', 
    [
        body('nome').notEmpty().withMessage('Nome é obrigatório'),
        body('email').isEmail().withMessage('Email inválido')
    ],    
    controller.criarUsuario
);

router.get('/', controller.listarUsuarios);

module.exports = router;
