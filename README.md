# Secret Word Game

<div align="center">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React"/>
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white" alt="Axios"/>
</div>

## 🎮 Sobre o Projeto

Secret Word é um jogo de adivinhação de palavras desenvolvido com React e Vite. O jogador deve adivinhar a palavra secreta sugerindo letras, com um número limitado de tentativas. O jogo possui categorias, sistema de pontuação e interface responsiva.

## 🚀 Tecnologias Utilizadas

- JavaScript
- React
- Vite
- Axios (para buscar dados)

## 📦 Instalação

1. Clone o repositório:
	```bash
	https://github.com/Kauanrodrigues01/secret-word-react.git
	cd secret-word
	```
2. Instale as dependências:
	```bash
	npm install
	```
3. Inicie o servidor de desenvolvimento:
	```bash
	npm run dev
	```
4. Abra o navegador e acesse `http://localhost:5173` (ou a porta exibida no terminal).

## 🕹️ Como Jogar

- Clique em "Começar Jogo" para iniciar.
- Use a dica para tentar adivinhar a palavra secreta digitando letras.
- Você tem 10 tentativas para acertar a palavra.
- Cada letra correta vale pontos. Acertar a palavra inteira dá bônus!
- Se acabar as tentativas, o jogo termina e você pode tentar novamente.

## 📁 Estrutura do Projeto

```
secret-word/
├── public/
│   └── data/
│       └── words.json
├── src/
│   ├── components/
│   │   ├── Game/
│   │   ├── GameOver/
│   │   └── StartScreen/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```
