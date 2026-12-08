# 🎮 GameStore

Sistema web de uma loja de jogos desenvolvido como projeto avaliativo da disciplina de **Desenvolvimento Web I (DW1)**.

O GameStore permite consultar jogos cadastrados, visualizar informações sobre eles e gerenciar dados por meio de uma aplicação web conectada a um banco de dados PostgreSQL.

## 📌 Sobre o projeto

O projeto foi desenvolvido utilizando a arquitetura **MVC (Model-View-Controller)** e a comunicação entre Front-end e Back-end por meio de requisições HTTP.

O sistema também possui autenticação de usuários, com separação entre contas de administrador e clientes.

## 🚀 Funcionalidades

- Cadastro e autenticação de usuários.
- Login e logout.
- Diferenciação entre administrador e cliente.
- Gerenciamento de jogos.
- Gerenciamento de plataformas.
- Gerenciamento de desenvolvedoras.
- Consulta de jogos disponíveis.
- Biblioteca pessoal de jogos.
- Lista de jogos favoritos.

## 🛠️ Tecnologias utilizadas

**Front-end**
- HTML5
- CSS3
- JavaScript

**Back-end**
- Node.js
- Express

**Banco de dados**
- PostgreSQL

**Arquitetura**
- MVC (Model-View-Controller)
- API REST
- Operações CRUD (Create, Read, Update e Delete)

## 🗄️ Banco de dados

O banco de dados do GameStore é organizado nas seguintes tabelas:

| Tabela | Finalidade |
|---|---|
| `desenvolvedoras` | Armazena as desenvolvedoras dos jogos. |
| `plataformas` | Armazena as plataformas disponíveis. |
| `jogos` | Armazena os dados dos jogos. |
| `detalhes_jogo` | Armazena informações complementares dos jogos. |
| `jogo_plataforma` | Relaciona jogos e plataformas. |
| `clientes` | Armazena os dados dos clientes. |
| `usuarios` | Armazena os dados de autenticação e os tipos de usuário. |
| `biblioteca` | Registra os jogos adicionados à biblioteca dos clientes. |
| `favoritos` | Registra os jogos favoritados pelos clientes. |

## ⚙️ Como executar o projeto

### 1. Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- Um editor de código, como o [Visual Studio Code](https://code.visualstudio.com/).

### 2. Clonar o repositório

```bash
git clone https://github.com/JaoVitorBR15/JoaoVitorBrito_4bim_LojaDeGamesAtualizada.git
```

Entre na pasta do projeto:

```bash
cd JoaoVitorBrito_4bim_LojaDeGamesAtualizada
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar o banco de dados

- Crie o banco de dados PostgreSQL.
- Configure as credenciais de conexão no arquivo de ambiente `.env`.
- Execute os scripts SQL e as migrações disponibilizadas na pasta `configuracao`, conforme necessário.

### 5. Criar a conta administrativa

Configure os dados iniciais do administrador nas variáveis de ambiente e execute:

```bash
npm run admin:criar
```

### 6. Iniciar o servidor

```bash
npm start
```

Com o servidor iniciado, abra as páginas do Front-end utilizando uma extensão como Live Server no Visual Studio Code.

## 👥 Tipos de usuário

**Administrador:** possui acesso às funcionalidades administrativas do sistema, incluindo o gerenciamento dos dados da loja.

**Cliente:** possui acesso às funcionalidades destinadas aos consumidores, como consultar jogos, adicionar títulos à biblioteca e marcar favoritos.

## 📁 Organização do projeto

O projeto está dividido em duas partes principais:

- `backend/`: contém o servidor, as rotas, os controladores, os middlewares e a conexão com o banco de dados.
- `frontend/`: contém as páginas HTML, os arquivos CSS e os scripts JavaScript da interface.
- `configuracao/`: contém arquivos relacionados à configuração e ao banco de dados.

## 🎓 Informações acadêmicas

**Disciplina:** Desenvolvimento Web I (DW1)  
**Projeto:** GameStore — Loja de Games  
**Período:** 4º Bimestre de 2026  
**Aluno:** João Vitor Brito

## 📄 Licença

Projeto desenvolvido para fins educacionais.