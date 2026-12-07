const express = require('express');

const plataformaController =
    require('../controllers/plataformaController');

const router = express.Router();
const autenticar = require('../middlewares/authMiddleware');
const exigirAdmin = require('../middlewares/adminMiddleware');
const somenteAdmin = [autenticar, exigirAdmin];


router.get(
    '/listar',
    plataformaController.listarPlataformas
);

router.get(
    '/:id',
    plataformaController.obterPlataforma
);

router.post(
    '/',
    somenteAdmin,
    plataformaController.criarPlataforma
);

router.put(
    '/:id',
    somenteAdmin,
    plataformaController.atualizarPlataforma
);

router.delete(
    '/:id',
    somenteAdmin,
    plataformaController.deletarPlataforma
);


module.exports = router;