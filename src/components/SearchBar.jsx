import { useState } from "react";

export function SearchBar({ onSearch, isLoading }) {
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(query);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Ex.: São Paulo, Curitiba, Lisboa..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        disabled={isLoading}
        aria-label="Nome da cidade"
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Buscando..." : "Buscar"}
      </button>
    </form>
  );
}