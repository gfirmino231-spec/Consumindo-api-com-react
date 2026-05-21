import { useState, useEffect } from "react";
import { buscarLivros } from "../services/booksApi";
import BookCard from "../components/BookCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import "./Pesquisa.css";

function Pesquisa() {
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    async function carregarLivros() {
      try {
        setCarregando(true);
        setErro(null);
        const dados = await buscarLivros();
        setLivros(dados);
      } catch (e) {
        setErro(e.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarLivros();
  }, []);

  const livrosFiltrados = livros.filter((livro) =>
    livro.titulo.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <main className="pesquisa">
      <div className="pesquisa__hero">
        <p className="pesquisa__eyebrow">Biblioteca Front-end</p>
        <h1 className="pesquisa__title">
          Encontre seu próximo<br />
          <span className="pesquisa__title--accent">livro técnico</span>
        </h1>
        <div className="pesquisa__search-wrap">
          <span className="pesquisa__search-icon">⌕</span>
          <input
            className="pesquisa__search"
            type="text"
            placeholder="Buscar por título…"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            aria-label="Buscar livros por título"
          />
          {busca && (
            <button
              className="pesquisa__search-clear"
              onClick={() => setBusca("")}
              aria-label="Limpar busca"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="pesquisa__content">
        {carregando && <LoadingSpinner />}

        {erro && !carregando && <ErrorMessage mensagem={erro} />}

        {!carregando && !erro && (
          <>
            <p className="pesquisa__count">
              {livrosFiltrados.length === 0
                ? "Nenhum livro encontrado"
                : `${livrosFiltrados.length} livro${livrosFiltrados.length !== 1 ? "s" : ""} encontrado${livrosFiltrados.length !== 1 ? "s" : ""}`}
            </p>
            <div className="pesquisa__grid">
              {livrosFiltrados.map((livro, i) => (
                <div
                  key={livro.id}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <BookCard livro={livro} />
                </div>
              ))}
            </div>

            {livrosFiltrados.length === 0 && busca && (
              <div className="pesquisa__empty">
                <span>📭</span>
                <p>Nenhum livro com "{busca}" no título.</p>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default Pesquisa;
