const express = require('express');

const desenvolvedoraController =
    require('../controllers/desenvolvedoraController');

const router = express.Router();
const autenticar = require('../middlewares/authMiddleware');
const exigirAdmin = require('../middlewares/adminMiddleware');
const somenteAdmin = [autenticar, exigirAdmin];


router.get(
    '/listar',
    desenvolvedoraController.listarDesenvolvedoras
);

router.get(
    '/:id',
    desenvolvedoraController.obterDesenvolvedora
);

router.post(
    '/',
    somenteAdmin,
    desenvolvedoraController.criarDesenvolvedora
);

router.put(
    '/:id',
    somenteAdmin,
    desenvolvedoraController.atualizarDesenvolvedora
);

router.delete(
    '/:id',
    somenteAdmin,
    desenvolvedoraController.deletarDesenvolvedora
);


module.exports = router;