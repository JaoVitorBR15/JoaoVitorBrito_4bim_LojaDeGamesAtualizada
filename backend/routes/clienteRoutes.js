const express = require('express');

const clienteController =
    require('../controllers/clienteController');

const router = express.Router();
const autenticar = require('../middlewares/authMiddleware');
const exigirAdmin = require('../middlewares/adminMiddleware');
const somenteAdmin = [autenticar, exigirAdmin];
router.use(...somenteAdmin);


router.get(
    '/listar',
    clienteController.listarClientes
);

router.get(
    '/:id',
    clienteController.obterCliente
);

router.post(
    '/',
    somenteAdmin,
    clienteController.criarCliente
);

router.put(
    '/:id',
    somenteAdmin,
    clienteController.atualizarCliente
);

router.delete(
    '/:id',
    somenteAdmin,
    clienteController.deletarCliente
);


module.exports = router;