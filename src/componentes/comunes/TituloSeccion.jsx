/** Asocia el título de segundo nivel con la sección que lo contiene mediante su id. */
export function TituloSeccion({ id, antetitulo, encabezado, className = '' }) {
  return (
    <div className={className}>
      {antetitulo && <p className="antetitulo mb-5">{antetitulo}</p>}
      <h2 id={id} className="texto-titulo text-balance">
        {encabezado}
      </h2>
    </div>
  );
}
