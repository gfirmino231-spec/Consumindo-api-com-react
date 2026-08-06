# Consumindo API com React

Biblioteca de livros técnicos em React que consome uma API externa (JSON hospedado no GitHub), com busca por título, página de lançamentos e tratamento de carregamento e erro.

## Stack

React 19 · React Router DOM 7 · Create React App (react-scripts 5) · CSS puro

## Estrutura

```
biblioteca-frontend/
├── src/
│   ├── components/    BookCard, Navbar, LoadingSpinner, ErrorMessage
│   ├── pages/         Pesquisa, Lancamentos
│   ├── services/      booksApi.js — chamada à API
│   ├── styles/        global.css
│   ├── App.js         rotas
│   └── index.js
└── public/
```

## Rotas

| Rota | Página | O que faz |
| --- | --- | --- |
| `/` | `Pesquisa` | Lista todos os livros e filtra por título conforme você digita |
| `/lancamentos` | `Lancamentos` | Mostra os 5 livros mais recentes, ordenados por `ano` (com fallback para `id`) |

## Consumo da API

`src/services/booksApi.js` faz um `fetch` para:

```
https://raw.githubusercontent.com/proflucassousa/api-books/main/livros.json
```

Se a resposta não for `ok`, a função lança um erro que as páginas capturam e exibem no componente `ErrorMessage`. Enquanto a requisição está em andamento, aparece o `LoadingSpinner`.

Cada livro é renderizado num `BookCard`, que trunca o resumo em 110 caracteres e substitui a capa por um placeholder caso a imagem falhe ao carregar.

## Como rodar

```bash
cd biblioteca-frontend
npm install
npm start
```

A aplicação abre em `http://localhost:3000`.

## Scripts

- `npm start` — servidor de desenvolvimento
- `npm run build` — build de produção em `build/`
- `npm test` — testes
