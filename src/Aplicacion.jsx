import { Routes, Route, Navigate } from 'react-router';
import { MarcoSitio } from './estructura/MarcoSitio.jsx';
import { Inicio } from './paginas/Inicio.jsx';
import { QuienesSomos } from './paginas/QuienesSomos.jsx';
import { Servicios } from './paginas/Servicios.jsx';
import { DetalleServicio } from './paginas/DetalleServicio.jsx';
import { Noticias } from './paginas/Noticias.jsx';
import { DetalleNoticia } from './paginas/DetalleNoticia.jsx';
import { PaginaNoEncontrada } from './paginas/PaginaNoEncontrada.jsx';

/**
 * Define qué página ocupa cada URL dentro del marco compartido.
 * Los dos parámetros identifican fichas del catálogo y artículos.
 */
export function Aplicacion() {
  return (
    <Routes>
      <Route path="/" element={<MarcoSitio />}>
        <Route index element={<Inicio />} />
        <Route path="quienes-somos" element={<QuienesSomos />} />
        <Route path="servicios" element={<Servicios />} />
        <Route path="servicios/:idServicio" element={<DetalleServicio />} />
        <Route path="noticias" element={<Noticias />} />
        <Route path="noticias/:idNoticia" element={<DetalleNoticia />} />
        <Route path="recursos" element={<Navigate to="/noticias" replace />} />
        <Route path="*" element={<PaginaNoEncontrada />} />
      </Route>
    </Routes>
  );
}
