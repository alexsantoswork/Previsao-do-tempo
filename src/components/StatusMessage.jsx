export function StatusMessage({ loading, error, hasData }) {
  if (loading) {
    return <p className="status-message">Carregando previsão do tempo...</p>;
  }

  if (error) {
    return <p className="status-message error">{error}</p>;
  }

  if (!hasData) {
    return (
      <p className="status-message">
        Busque por uma cidade para ver a temperatura atual e os detalhes do clima.
      </p>
    );
  }

  return null;
}