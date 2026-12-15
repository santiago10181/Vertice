import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { BotonEnlace } from '../comunes/BotonEnlace.jsx';
import { Enlace } from '../comunes/Enlace.jsx';
import { Imagen } from '../comunes/Imagen.jsx';

/**
 * En Inicio muestra ejemplos breves. En Servicios muestra la descripción completa.
 * La página que lo muestra conserva la selección en memoria o en la URL.
 * @param {object} propiedades
 * @param {string} [propiedades.id]
 * @param {string} propiedades.encabezado
 * @param {typeof import('../../contenido/servicios/catalogo.js').catalogoServicios} [propiedades.elementos]
 * @param {{etiqueta: string, href: string, variante: string}} [propiedades.accion]
 * @param {string} [propiedades.idSeleccionado]
 * @param {(id: string) => void} [propiedades.alSeleccionar]
 * @param {boolean} [propiedades.destacado]
 */
export function SelectorServicios({
  id = 'servicios',
  encabezado,
  elementos = [],
  accion,
  idSeleccionado,
  alSeleccionar,
  destacado = false,
}) {
  const [idLocal, cambiarIdLocal] = useState(idSeleccionado);
  const idActivo = alSeleccionar ? idSeleccionado : idLocal;
  const activo = elementos.find((elemento) => elemento.id === idActivo) ?? elementos[0];

  function elegir(elemento) {
    if (alSeleccionar) alSeleccionar(elemento.id);
    else cambiarIdLocal(elemento.id);
  }

  function manejarTeclado(evento, indice) {
    // Las flechas recorren una lista circular. Inicio y Fin van a los extremos.
    const total = elementos.length;
    const destinos = {
      Home: 0,
      End: total - 1,
      ArrowUp: (indice + total - 1) % total,
      ArrowDown: (indice + 1) % total,
    };
    const siguiente = destinos[evento.key];
    if (typeof siguiente !== 'number') return;
    evento.preventDefault();
    elegir(elementos[siguiente]);
    const lista = evento.currentTarget.closest('ol');
    const botones = lista?.querySelectorAll('[data-service-select]');
    botones?.[siguiente]?.focus();
  }

  return (
    <section id={id} aria-labelledby={id + '-title'} className="contenedor soluciones">
      {destacado ? (
        <div className="cabecera-catalogo">
          <div>
            <p className="antetitulo">Lo que hacemos</p>
            <h2 id={id + '-title'} className="titulo-seccion">
              Nuestras soluciones.
            </h2>
          </div>
          <Enlace className="enlace-texto" href="/servicios">
            Ver todos los servicios <ArrowUpRight size={18} aria-hidden="true" />
          </Enlace>
        </div>
      ) : (
        <h2 id={id + '-title'} className="sr-only">
          {encabezado}
        </h2>
      )}
      {activo && (
        <div className="catalogo">
          <figure>
            <Imagen
              key={activo.id}
              src={activo.imagen}
              alt={activo.textoAlternativo}
              width={508}
              height={508}
              loading={destacado ? 'lazy' : 'eager'}
              posicion={activo.posicionImagen}
              className="animar-imagen-servicio"
            />
          </figure>
          <div>
            <ol>
              {elementos.map((servicio, indice) => {
                const seleccionado = activo.id === servicio.id;
                return (
                  <li key={servicio.id}>
                    <button
                      data-service-select
                      type="button"
                      aria-pressed={seleccionado}
                      aria-expanded={seleccionado}
                      aria-controls={'info-' + servicio.id}
                      onClick={() => elegir(servicio)}
                      onKeyDown={(evento) => manejarTeclado(evento, indice)}
                    >
                      <small>{servicio.numero}</small>
                      <span>{destacado ? servicio.tituloCorto : servicio.titulo}</span>
                      <ChevronDown aria-hidden="true" />
                    </button>
                    <div id={'info-' + servicio.id} hidden={!seleccionado}>
                      <p>
                        {destacado && servicio.ejemplo ? servicio.ejemplo : servicio.descripcion}
                      </p>
                      <Enlace href={servicio.href} className="enlace-texto">
                        Explorar {servicio.tituloMenu}
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </Enlace>
                    </div>
                  </li>
                );
              })}
            </ol>
            {accion && !destacado && <BotonEnlace {...accion} className="mt-7" />}
          </div>
        </div>
      )}
    </section>
  );
}
