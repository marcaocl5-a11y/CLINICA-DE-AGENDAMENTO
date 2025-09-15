# Clínica de Agendamento Online

## Descrição do Projeto
Este projeto é uma aplicação web completa (Full Stack) para agendamento de consultas médicas. Ele permite que pacientes se cadastrem, agendem consultas, e secretárias visualizem e gerenciem esses agendamentos em um painel administrativo.

## Tecnologias Utilizadas

### Backend
- **Node.js**: Ambiente de execução JavaScript.
- **Express.js**: Framework web para construir a API.
- **MongoDB**: Banco de dados NoSQL para armazenar usuários e agendamentos.
- **Mongoose**: Biblioteca para modelagem de dados do MongoDB.
- **JWT (JSON Web Tokens)**: Para autenticação de usuários.
- **Bcrypt**: Para criptografar senhas.

### Frontend
- **Vue.js 3**: Framework JavaScript para a interface do usuário.
- **Vite**: Ferramenta de build rápida para o frontend.
- **Pinia**: Gerenciamento de estado.
- **Vue Router**: Para navegação entre as telas.
- **Axios**: Cliente HTTP para comunicação com a API.

### APIs Externas
- **OpenWeatherMap**: Para exibir a previsão do tempo no painel de controle.
- **ViaCEP**: Para preenchimento automático de endereço no cadastro.

## Como Executar o Projeto

### Pré-requisitos
- Node.js e npm instalados.
- MongoDB instalado e rodando localmente (ou uma conta no MongoDB Atlas).

### 1. Backend
Navegue até a pasta `backend` e instale as dependências:
```bash
cd backend
npm install