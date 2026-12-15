import { useLocation } from 'react-router';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Marca } from './Marca.jsx';
import { Navegacion } from './Navegacion.jsx';

/** Controla la navegación móvil. Al cerrar con Escape devuelve el foco al botón del menú. */
export function Cabecera({ marca, navegacion, contacto }) {
  const [abierto, cambiarApertura] = useState(false);
  const { key: clave, pathname } = useLocation();
  const [conDesplazamiento, marcarDesplazamiento] = useState(false);
  const refCabecera = useRef(null);
  const botonMenu = useRef(null);

  useEffect(() => {
    const comprobarDesplazamiento = () => marcarDesplazamiento(window.scrollY > 50);
    comprobarDesplazamiento();
    window.addEventListener('scroll', comprobarDesplazamiento, { passive: true });
    return () => window.removeEventListener('scroll', comprobarDesplazamiento);
  }, []);
  useEffect(() => cambiarApertura(false), [clave]);

  useEffect(() => {
    if (!abierto) return;
    const consultaPantalla = window.matchMedia('(min-width: 1101px)');
    const cerrar = () => cambiarApertura(false);
    function cerrarSiEstaFuera(evento) {
      if (!refCabecera.current?.contains(evento.target)) cerrar();
    }
    document.addEventListener('pointerdown', cerrarSiEstaFuera);
    document.addEventListener('focusin', cerrarSiEstaFuera);
    consultaPantalla.addEventListener('change', cerrar);
    return () => {
      document.removeEventListener('pointerdown', cerrarSiEstaFuera);
      document.removeEventListener('focusin', cerrarSiEstaFuera);
      consultaPantalla.removeEventListener('change', cerrar);
    };
  }, [abierto]);

  return (
    <header
      ref={refCabecera}
      className="cabecera-sitio"
      data-home={pathname === '/'}
      data-scrolled={conDesplazamiento}
      data-open={abierto}
      onKeyDown={(evento) => {
        if (abierto && evento.key === 'Escape') {
          cambiarApertura(false);
          botonMenu.current?.focus();
        }
      }}
    >
      <div className="contenedor barra-navegacion">
        <Marca {...marca} fondoOscuro />
        <button
          ref={botonMenu}
          type="button"
          className="boton-menu"
          aria-controls="navegacion-principal"
          aria-expanded={abierto}
          aria-label={abierto ? 'Cerrar navegación' : 'Abrir navegación'}
          onClick={() => cambiarApertura((valor) => !valor)}
        >
          {abierto ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <Navegacion
          enlaces={navegacion}
          contacto={contacto}
          menuMovilAbierto={abierto}
          alNavegar={() => cambiarApertura(false)}
        />
      </div>
    </header>
  );
}
