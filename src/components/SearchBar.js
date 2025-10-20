import { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [term, setTerm] = useState('');
  const [year, setYear] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(term.trim(), year.trim());
  }

  return (
    <form className="topbar" onSubmit={handleSubmit}>
      <input
        placeholder="Busque por título…"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
      <input
        placeholder="Ano (ex: 1994)"
        value={year}
        onChange={(e) => setYear(e.target.value)}
        style={{ width: 100, marginLeft: 8 }}
      />
      <button className="button" type="submit" style={{ marginLeft: 8 }}>
        Buscar
      </button>
    </form>
  );
}