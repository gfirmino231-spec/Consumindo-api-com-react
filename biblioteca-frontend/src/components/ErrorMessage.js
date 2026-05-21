import "./ErrorMessage.css";

function ErrorMessage({ mensagem }) {
  return (
    <div className="error">
      <span className="error__icon">⚠</span>
      <p className="error__text">{mensagem || "Algo deu errado. Tente novamente."}</p>
    </div>
  );
}

export default ErrorMessage;
