/** Informa de la categoría elegida. La página actualiza la URL y devuelve el valor activo. */
export function FiltroCategorias({
  categorias,
  valor,
  alCambiar,
  etiqueta = 'Filtrar por categoría',
  controla,
}) {
  return (
    <div role="group" aria-label={etiqueta} className="filtros-noticias">
      {categorias.map(({ id, etiqueta: texto }) => (
        <button
          key={id}
          type="button"
          aria-pressed={valor === id}
          aria-controls={controla}
          onClick={() => alCambiar(id)}
        >
          {texto}
        </button>
      ))}
    </div>
  );
}
