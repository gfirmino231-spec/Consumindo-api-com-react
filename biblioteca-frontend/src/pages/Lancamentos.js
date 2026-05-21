import { useState, useEffect } from "react";
import { buscarLivros } from "../services/booksApi";
import BookCard from "../components/BookCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import "./Lancamentos.css";

const QUANTIDADE_LANCAMENTOS = 5;

function Lancamentos() {
  const [livros, setLivros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    async function carregarLivros() {
      try {
        setCarregando(true);
        setErro(null);
        const dados = await buscarLivros();
        // Pega os últimos 5 (considerando que a API retorna em ordem cronológica)
        const ultimos = [...dados]
          .sort((a, b) => (b.ano || b.id) - (a.ano || a.id))
          .slice(0, QUANTIDADE_LANCAMENTOS);
        setLivros(ultimos);
      } catch (e) {
        setErro(e.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarLivros();
  }, []);

  return (
    <main className="lancamentos">
      <div className="lancamentos__hero">
        <div className="lancamentos__hero-label">
          <span className="lancamentos__dot" />
          Atualizações recentes
        </div>
        <h1 className="lancamentos__title">
          Últimos<br />
          <span className="lancamentos__title--accent">Lançamentos</span>
        </h1>
        <p className="lancamentos__subtitle">
          Os {QUANTIDADE_LANCAMENTOS} livros mais recentes da biblioteca Front-end
        </p>
      </div>

      <div className="lancamentos__content">
        {carregando && <LoadingSpinner />}

        {erro && !carregando && <ErrorMessage mensagem={erro} />}

        {!carregando && !erro && (
          <div className="lancamentos__grid">
            {livros.map((livro, i) => (
              <div
                key={livro.id}
                className="lancamentos__item"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="lancamentos__rank">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <BookCard livro={livro} destaque />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Lancamentos;
