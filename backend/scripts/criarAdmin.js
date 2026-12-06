require('dotenv').config();

const { pool, query } = require('../database');
const { gerarHash } = require('../utils/password');

async function executar() {
    const nome = String(process.env.ADMIN_NAME || 'Administrador GameStore').trim();
    const email = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const senha = String(process.env.ADMIN_INITIAL_PASSWORD || '');

    if (!email || senha.length < 8 || senha.length > 128) {
        throw new Error(
            'Configure ADMIN_EMAIL e ADMIN_INITIAL_PASSWORD (entre 8 e 128 caracteres) no .env.'
        );
    }

    const existente = await query(
        `SELECT id_usuario, tipo_usuario
         FROM usuarios
         WHERE LOWER(email_usuario) = $1`,
        [email]
    );

    const hash = await gerarHash(senha);

    if (existente.rows.length > 0) {
        if (existente.rows[0].tipo_usuario !== 'admin') {
            throw new Error('O e-mail informado já pertence a uma conta que não é administradora.');
        }

        await query(
            `UPDATE usuarios
             SET nome_usuario = $1, senha_usuario = $2
             WHERE id_usuario = $3`,
            [nome, hash, existente.rows[0].id_usuario]
        );

        console.log('Dados e senha do administrador atualizados com sucesso.');
        return;
    }

    await query(
        `INSERT INTO usuarios
            (nome_usuario, email_usuario, senha_usuario, tipo_usuario, id_cliente)
         VALUES ($1, $2, $3, 'admin', NULL)`,
        [nome, email, hash]
    );

    console.log('Conta administrativa criada com sucesso.');
}

executar()
    .catch(erro => {
        console.error('Erro ao configurar administrador:', erro.message);
        process.exitCode = 1;
    })
    .finally(() => pool.end());
