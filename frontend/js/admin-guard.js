(async function () {
    try {
        const resposta = await fetch(`${window.location.protocol}//${window.location.hostname}:3001/auth/sessao`, { credentials: 'include' });
        if (!resposta.ok) throw new Error();
        const { usuario } = await resposta.json();
        if (usuario.tipo_usuario !== 'admin') throw new Error();
    } catch (_) {
        alert('Esta página é exclusiva para administradores.');
        location.replace('login/login.html');
    }
})();
