import "./BookCard.css";

function BookCard({ livro, destaque = false }) {
  const resumoCurto =
    livro.resumo && livro.resumo.length > 110
      ? livro.resumo.slice(0, 110) + "…"
      : livro.resumo;

  return (
    <article className={`card ${destaque ? "card--destaque" : ""}`}>
      <div className="card__cover-wrap">
        <img
          className="card__cover"
          src={livro.imagem}
          alt={`Capa do livro ${livro.titulo}`}
          loading="lazy"
          onError={(e) => {
            e.target.src =
              "https://placehold.co/200x270/141416/9896a0?text=Sem+Capa";
          }}
        />
        {destaque && (
          <span className="card__badge">✦ Novo</span>
        )}
      </div>
      <div className="card__body">
        <h3 className="card__title">{livro.titulo}</h3>
        <p className="card__desc">{resumoCurto}</p>
      </div>
    </article>
  );
}

export default BookCard;
