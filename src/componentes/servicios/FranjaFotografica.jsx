import { BotonEnlace } from '../comunes/BotonEnlace.jsx';
import { Imagen } from '../comunes/Imagen.jsx';

/** La portada aporta el título principal y carga la foto enseguida. El cierre usa un subtítulo y carga diferida. */
export function FranjaFotografica({
  id,
  antetitulo,
  titulo,
  encabezado,
  descripcion,
  imagen,
  accion,
  variante = 'cierre',
}) {
  const esPortada = variante === 'portada';
  const EtiquetaTitulo = esPortada ? 'h1' : 'h2';
  return (
    <section id={id} aria-labelledby={id + '-title'} className="franja-fotografica sobre-oscuro">
      <Imagen
        {...imagen}
        loading={esPortada ? 'eager' : 'lazy'}
        className={esPortada ? 'zoom-foto' : ''}
      />
      <div className="contenedor">
        {antetitulo && <p className="antetitulo entrada entrada-1">{antetitulo}</p>}
        <EtiquetaTitulo
          id={id + '-title'}
          className={esPortada ? 'entrada entrada-2' : 'titulo-seccion'}
        >
          {titulo ?? encabezado}
        </EtiquetaTitulo>
        {descripcion && <p className="introduccion entrada entrada-3">{descripcion}</p>}
        {accion && <BotonEnlace {...accion} />}
      </div>
    </section>
  );
}
