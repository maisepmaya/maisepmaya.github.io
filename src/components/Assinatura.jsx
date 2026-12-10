export function Cursor({ nome, cor = "rosa", className = "", pata = false }) {
  return (
    <span
      className={`cursor-colab cursor-${cor} ${className}`}
      aria-hidden="true"
    >
      {pata ? (
        <svg viewBox="0 0 32 32" className="pata">
          <ellipse cx="16" cy="21" rx="7" ry="6" />
          <ellipse cx="7" cy="13" rx="3" ry="4" />
          <ellipse cx="13" cy="8" rx="3" ry="4" />
          <ellipse cx="20" cy="8" rx="3" ry="4" />
          <ellipse cx="26" cy="13" rx="3" ry="4" />
        </svg>
      ) : (
        <svg viewBox="0 0 28 36">
          <path d="M3 2 L3 30 L10 23 L15 34 L20 32 L15 21 L25 21 Z" />
        </svg>
      )}
      <span className="cursor-nome">{nome}</span>
    </span>
  );
}

export function Selecao({ children, rotulo }) {
  return (
    <span className="selecao">
      {children}
      <span className="selecao-alcas" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      {rotulo && (
        <span className="selecao-rotulo" aria-hidden="true">
          {rotulo}
        </span>
      )}
    </span>
  );
}
