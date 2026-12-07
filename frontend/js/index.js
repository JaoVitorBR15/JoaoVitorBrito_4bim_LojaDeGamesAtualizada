const API = `${window.location.protocol}//${window.location.hostname}:3001`;

async function redirecionarPerfil() { try { const r=await fetch(`${API}/auth/sessao`,{credentials:'include'}); if(!r.ok){location.replace('login/login.html');return;} const {usuario}=await r.json(); location.replace(usuario.tipo_usuario==='admin'?'admin/painel.html':'cliente/loja.html'); } catch (_) { location.replace('login/login.html'); } }

async function verificarServidor() {
    const statusText = document.getElementById('statusText');

    try {
        const resposta = await fetch(`${API}/`);

        if (!resposta.ok) {
            throw new Error();
        }

        statusText.textContent = 'Servidor conectado e API funcionando.';
    } catch (erro) {
        statusText.textContent =
            'Não foi possível conectar ao servidor. Verifique se o Node.js está rodando.';
    }
}

verificarServidor();
redirecionarPerfil();
