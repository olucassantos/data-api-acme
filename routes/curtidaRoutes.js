const express = require('express');
const router = express.Router();
const controller = require('../controllers/curtidaController');

router.post('/', controller.curtirUsuario);
router.get('/', controller.listarCurtidas);

module.exports = router;
