# 📚 FrontLib — Biblioteca Front-end

Aplicação React que consome uma API pública para listar livros de Front-end, desenvolvida como projeto CP 06.

## 🖥️ Preview

> **Duas páginas:** Pesquisa com busca em tempo real + Últimos Lançamentos com destaque visual.

---

## 🚀 Como rodar localmente

### Pré-requisitos
- Node.js 16+
- npm 8+

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/biblioteca-frontend.git
cd biblioteca-frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm start
```

A aplicação abrirá em [http://localhost:3000](http://localhost:3000).

### Build de produção

```bash
npm run build
```

---

## 📁 Estrutura do projeto

```
biblioteca-frontend/
├── public/
│   └── index.html              # HTML base
├── src/
│   ├── components/
│   │   ├── Navbar.js           # Barra de navegação (React Router)
│   │   ├── Navbar.css
│   │   ├── BookCard.js         # Card reutilizável (suporta modo destaque)
│   │   ├── BookCard.css
│   │   ├── LoadingSpinner.js   # Indicador de carregamento
│   │   ├── LoadingSpinner.css
│   │   ├── ErrorMessage.js     # Mensagem de erro amigável
│   │   └── ErrorMessage.css
│   ├── pages/
│   │   ├── Pesquisa.js         # Página com busca e listagem completa
│   │   ├── Pesquisa.css
│   │   ├── Lancamentos.js      # Página com os 5 livros mais recentes
│   │   └── Lancamentos.css
│   ├── services/
│   │   └── booksApi.js         # Camada de acesso à API
│   ├── styles/
│   │   └── global.css          # Variáveis CSS, reset e estilos globais
│   ├── App.js                  # Rotas e estrutura principal
│   └── index.js                # Entry point React
├── package.json
└── README.md
```

---

## 🔌 API utilizada

```
https://raw.githubusercontent.com/proflucassousa/api-books/main/livros.json
```

Campos consumidos:
| Campo    | Descrição                  |
|----------|----------------------------|
| `id`     | Identificador único        |
| `imagem` | URL da capa do livro       |
| `titulo` | Título do livro            |
| `resumo` | Descrição resumida         |

---

## 📄 Páginas

### `/` — Pesquisa
- Barra de busca que filtra livros por título em tempo real
- Grid responsivo de cards com imagem, título e resumo
- Animação de hover (elevação + escala)
- Contador de resultados e estado vazio

### `/lancamentos` — Últimos Lançamentos
- Exibe os 5 livros mais recentes (ordenados por `ano` ou posição na API)
- Badge pulsante "✦ Novo" em cada card
- Número de ranking sobreposto ao card
- Destaque visual com borda e glow laranja ao passar o mouse

---

## 🛠️ Tecnologias

- **React 19** — UI e gerenciamento de estado (useState, useEffect)
- **React Router DOM 7** — Navegação entre páginas (BrowserRouter, Routes, NavLink)
- **CSS nativo** — Sem frameworks; variáveis CSS, animações e responsividade
- **Google Fonts** — Playfair Display + DM Sans
- **Fetch API** — Consumo da API REST

---

## ☁️ Deploy

Indicado: **Vercel** ou **Netlify**

**Vercel:**
```bash
npm install -g vercel
vercel --prod
```

**Netlify:** conecte o repositório GitHub e configure o build como `npm run build` com diretório de publicação `build/`.

---

## 👤 Autoria

Projeto individual — CP 06  
Disciplina: Desenvolvimento Front-end com React
