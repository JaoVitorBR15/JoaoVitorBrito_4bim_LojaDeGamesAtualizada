function exigirCliente(req, res, next) {
    if (!req.usuario || req.usuario.tipo_usuario !== 'cliente' || !req.usuario.id_cliente) {
        return res.status(403).json({ erro: 'Recurso disponível somente para clientes.' });
    }
    return next();
}

module.exports = exigirCliente;
