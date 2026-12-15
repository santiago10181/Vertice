/** Define el ancho y el fondo de un bloque. idTitulo conecta la sección con su encabezado accesible. */
export function SeccionEditorial({
  id = undefined,
  idTitulo,
  className = '',
  tono = 'claro',
  children,
}) {
  return (
    <section
      id={id}
      aria-labelledby={idTitulo}
      className={'seccion-editorial ' + (tono === 'azul' ? 'sobre-oscuro' : '')}
    >
      <div className={'contenedor ' + className}>{children}</div>
    </section>
  );
}
