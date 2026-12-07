const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

if (!process.env.COOKIE_SECRET || process.env.COOKIE_SECRET.length < 32) {
    throw new Error('Defina COOKIE_SECRET com pelo menos 32 caracteres no arquivo .env.');
}

const jogoRoutes = require('./routes/jogoRoutes');
const plataformaRoutes = require('./routes/plataformaRoutes');
const desenvolvedoraRoutes = require('./routes/desenvolvedoraRoutes');
const clienteRoutes = require('./routes/clienteRoutes');
const loginRoutes = require('./routes/loginRoutes');
const bibliotecaRoutes = require('./routes/bibliotecaRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
    origin: true,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/imagens', express.static(path.join(__dirname, '../imagens')));

// Rotas de autenticação
app.use('/auth', loginRoutes);
app.use('/biblioteca', bibliotecaRoutes);

// Rotas existentes da Game Store
app.use('/jogo', jogoRoutes);
app.use('/plataforma', plataformaRoutes);
app.use('/desenvolvedora', desenvolvedoraRoutes);
app.use('/cliente', clienteRoutes);

app.get('/', (req, res) => {
    res.json({ mensagem: 'Game Store API funcionando!' });
});

app.listen(PORT, () => {
    console.log(`Servidor funcionando em http://localhost:${PORT}`);
});
