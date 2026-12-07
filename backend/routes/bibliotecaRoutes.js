const express = require('express');
const { query } = require('../database');
const autenticar = require('../middlewares/authMiddleware');
const exigirCliente = require('../middlewares/clienteMiddleware');
const router = express.Router();

router.use(autenticar, exigirCliente);

router.get('/:tipo', async (req, res) => {
    const tabela = req.params.tipo === 'favoritos' ? 'favoritos' : req.params.tipo === 'biblioteca' ? 'biblioteca' : null;
    if (!tabela) return res.status(404).json({ erro: 'Lista não encontrada.' });
    try {
        const resultado = await query(`SELECT j.id_jogo, j.nome, j.imagem, d.nome AS desenvolvedora
            FROM ${tabela} x JOIN jogos j ON j.id_jogo=x.id_jogo
            JOIN desenvolvedoras d ON d.id_desenvolvedora=j.id_desenvolvedora
            WHERE x.id_cliente=$1 ORDER BY j.nome`, [req.usuario.id_cliente]);
        return res.json(resultado.rows);
    } catch (erro) { console.error(erro); return res.status(500).json({ erro: 'Não foi possível carregar sua lista.' }); }
});

router.post('/:tipo/:idJogo', async (req, res) => {
    const tabela = req.params.tipo === 'favoritos' ? 'favoritos' : req.params.tipo === 'biblioteca' ? 'biblioteca' : null;
    if (!tabela) return res.status(404).json({ erro: 'Lista não encontrada.' });
    try {
        await query(`INSERT INTO ${tabela} (id_cliente,id_jogo) VALUES ($1,$2) ON CONFLICT DO NOTHING`, [req.usuario.id_cliente, req.params.idJogo]);
        return res.status(200).json({ mensagem: 'Jogo adicionado à lista.' });
    } catch (erro) { if (erro.code === '23503') return res.status(404).json({ erro: 'Jogo não encontrado.' }); console.error(erro); return res.status(500).json({ erro: 'Não foi possível adicionar o jogo.' }); }
});

router.delete('/:tipo/:idJogo', async (req, res) => {
    const tabela = req.params.tipo === 'favoritos' ? 'favoritos' : req.params.tipo === 'biblioteca' ? 'biblioteca' : null;
    if (!tabela) return res.status(404).json({ erro: 'Lista não encontrada.' });
    try {
        await query(`DELETE FROM ${tabela} WHERE id_cliente=$1 AND id_jogo=$2`, [req.usuario.id_cliente, req.params.idJogo]);
        return res.json({ mensagem: 'Jogo removido da lista.' });
    } catch (erro) { console.error(erro); return res.status(500).json({ erro: 'Não foi possível remover o jogo.' }); }
});

module.exports = router;
