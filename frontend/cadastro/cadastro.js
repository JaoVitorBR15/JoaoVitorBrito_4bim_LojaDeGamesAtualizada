'use strict';
const API_CADASTRO = `${window.location.protocol}//${window.location.hostname}:3001/auth/cadastro`;

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#form-cadastro');
  const mensagem = document.querySelector('#mensagem');
  const botao = document.querySelector('#botao-cadastrar');
  document.querySelector('#ano').textContent = new Date().getFullYear();

  function informar(texto, tipo = '') {
    mensagem.textContent = texto;
    mensagem.className = `mensagem ${tipo}`;
  }

  form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    informar('');
    if (!form.reportValidity()) return;

    const nome = form.elements.nome.value.trim();
    const email = form.elements.email.value.trim();
    const telefone = form.elements.telefone.value.trim();
    const senha = form.elements.senha.value;
    const confirmarSenha = form.elements.confirmarSenha.value;

    if (senha.length < 8) return informar('A senha precisa ter pelo menos 8 caracteres.', 'erro');
    if (senha !== confirmarSenha) return informar('As senhas não coincidem.', 'erro');

    botao.disabled = true;
    botao.textContent = 'Criando conta...';
    try {
      const resposta = await fetch(API_CADASTRO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ nome, email, telefone, senha })
      });
      const dados = await resposta.json().catch(() => ({}));
      if (!resposta.ok) throw new Error(dados.erro || dados.mensagem || 'Não foi possível realizar o cadastro.');
      informar('Cadastro realizado! Redirecionando para o login...', 'sucesso');
      form.reset();
      window.setTimeout(() => { window.location.href = '../login/login.html'; }, 1200);
    } catch (erro) {
      console.error('Erro no cadastro:', erro);
      informar(erro.message === 'Failed to fetch'
        ? 'Não foi possível conectar ao servidor. Verifique se o backend está em execução.'
        : erro.message, 'erro');
    } finally {
      botao.disabled = false;
      botao.textContent = 'Criar conta';
    }
  });
});
