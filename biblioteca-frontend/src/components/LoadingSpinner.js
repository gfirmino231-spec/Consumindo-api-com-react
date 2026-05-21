import "./LoadingSpinner.css";

function LoadingSpinner() {
  return (
    <div className="loading">
      <div className="loading__ring" />
      <p className="loading__text">Carregando biblioteca…</p>
    </div>
  );
}

export default LoadingSpinner;
