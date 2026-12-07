const API_URL = `${window.location.protocol}//${window.location.hostname}:3001/auth`;

const formLogin = document.getElementById('formLogin');
const formCadastro = document.getElementById('formCadastro');
const mensagem = document.getElementById('mensagem');
const painelSessao = document.getElementById('painelSessao');
const formularios = document.getElementById('formularios');
const dadosUsuario = document.getElementById('dadosUsuario');
const btnSair = document.getElementById('btnSair');

function mostrarMensagem(texto, tipo = 'success') {
    mensagem.textContent = texto;
    mensagem.className = `message ${tipo}`;
}

async function requisicao(caminho, metodo = 'GET', dados = null) {
    const opcoes = {
        method: metodo,
        credentials: 'include',
        headers: {}
    };

    if (dados !== null) {
        opcoes.headers['Content-Type'] = 'application/json';
        opcoes.body = JSON.stringify(dados);
    }

    const resposta = await fetch(`${API_URL}/${caminho}`, opcoes);
    const resultado = await resposta.json();

    if (!resposta.ok) {
        throw new Error(resultado.erro || 'Ocorreu um erro na solicitação.');
    }

    return resultado;
}

function exibirUsuario(usuario) {
    dadosUsuario.textContent =
        `${usuario.nome_usuario} — perfil: ${usuario.tipo_usuario === 'admin' ? 'Administrador' : 'Cliente'}`;
    painelSessao.classList.remove('hidden');
    formularios.classList.add('hidden');
}

function exibirFormularios() {
    painelSessao.classList.add('hidden');
    formularios.classList.remove('hidden');
}

formLogin.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dados = Object.fromEntries(new FormData(formLogin));

    try {
        const resultado = await requisicao('login', 'POST', dados);
        mostrarMensagem(resultado.mensagem);
        formLogin.reset();
        exibirUsuario(resultado.usuario);
        window.location.href = resultado.usuario.tipo_usuario === 'admin'
            ? '../admin/painel.html' : '../cliente/loja.html';
    } catch (erro) {
        mostrarMensagem(erro.message, 'error');
    }
});

formCadastro.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dados = Object.fromEntries(new FormData(formCadastro));

    try {
        const resultado = await requisicao('cadastro', 'POST', dados);
        mostrarMensagem(resultado.mensagem);
        formCadastro.reset();
    } catch (erro) {
        mostrarMensagem(erro.message, 'error');
    }
});

btnSair.addEventListener('click', async () => {
    try {
        const resultado = await requisicao('logout', 'POST', {});
        mostrarMensagem(resultado.mensagem);
        exibirFormularios();
    } catch (erro) {
        mostrarMensagem(erro.message, 'error');
    }
});

async function verificarSessaoAtual() {
    try {
        const resultado = await requisicao('sessao');
        const usuario = resultado.usuario;
        window.location.href = usuario.tipo_usuario === 'admin' ? '../admin/painel.html' : '../cliente/loja.html';
    } catch (erro) {
        exibirFormularios();
    }
}

verificarSessaoAtual();
