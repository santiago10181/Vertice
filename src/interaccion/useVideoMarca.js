import { useEffect, useRef, useState } from 'react';
import { useMovimientoReducido } from './useMovimientoReducido.js';

const ESPERA_CARGA_MS = 2500;

/** Conecta React al reproductor cuando el navegador confirma que puede animar. */
export function useVideoMarca(intervaloMs) {
  const reproductor = useRef(null);
  const movimientoReducido = useMovimientoReducido(null);
  const [fallo, marcarFallo] = useState(false);
  const [cargando, establecerCarga] = useState(false);

  useEffect(() => {
    const nodo = reproductor.current;
    if (!nodo || movimientoReducido !== false || fallo) return;

    // El navegador pudo detectar el error antes de que React instalara los eventos.
    if (nodo.error || nodo.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      marcarFallo(true);
      return;
    }
    return controlarReproduccion(nodo, intervaloMs, establecerCarga, () => marcarFallo(true));
  }, [movimientoReducido, fallo, intervaloMs]);

  return {
    reproductor,
    mostrarImagenFija: movimientoReducido || fallo,
    cargando,
    alFallar: () => marcarFallo(true),
  };
}

/**
 * Pausa el video fuera de la pantalla o en una pestaña oculta.
 * La limpieza cancela los dos temporizadores y desconecta los eventos al salir de Inicio.
 */
function controlarReproduccion(nodo, intervaloMs, establecerCarga, alFallar) {
  let activo = true;
  let visible = true;
  let temporizador;
  let esperaDeDatos;
  let proximoInicio = 0;
  const puedeReproducir = () => activo && visible && !document.hidden;

  function alEsperarDatos() {
    clearTimeout(esperaDeDatos);
    esperaDeDatos = setTimeout(() => {
      if (puedeReproducir() && nodo.readyState < HTMLMediaElement.HAVE_FUTURE_DATA && !nodo.ended) {
        establecerCarga(true);
      }
    }, ESPERA_CARGA_MS);
  }

  function reproducir() {
    if (!puedeReproducir()) return;
    if (nodo.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) alEsperarDatos();
    nodo.muted = true;
    nodo.play().catch((error) => {
      if (activo && error.name !== 'AbortError') alFallar();
    });
  }

  function sincronizarReproduccion() {
    clearTimeout(temporizador);
    if (!puedeReproducir()) {
      nodo.pause();
    } else if (nodo.ended) {
      const espera = proximoInicio - performance.now();
      if (espera > 0) temporizador = setTimeout(reproducir, espera);
      else reproducir();
    } else if (nodo.paused) reproducir();
  }

  function alReproducir() {
    clearTimeout(esperaDeDatos);
    establecerCarga(false);
    // El intervalo se mide entre inicios. Descontamos lo que ya se reprodujo.
    proximoInicio = performance.now() + intervaloMs - nodo.currentTime * 1000;
  }

  // El navegador puede haber iniciado el video antes de que React se hidrate.
  if (nodo.readyState < HTMLMediaElement.HAVE_FUTURE_DATA && !nodo.ended) alEsperarDatos();
  else if (!nodo.paused || nodo.ended) alReproducir();
  nodo.addEventListener('waiting', alEsperarDatos);
  nodo.addEventListener('playing', alReproducir);
  nodo.addEventListener('ended', sincronizarReproduccion);
  document.addEventListener('visibilitychange', sincronizarReproduccion);
  const observador =
    typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entrada]) => {
          visible = entrada.isIntersecting;
          sincronizarReproduccion();
        })
      : null;
  observador?.observe(nodo);
  sincronizarReproduccion();

  return () => {
    activo = false;
    clearTimeout(esperaDeDatos);
    nodo.removeEventListener('waiting', alEsperarDatos);
    clearTimeout(temporizador);
    observador?.disconnect();
    document.removeEventListener('visibilitychange', sincronizarReproduccion);
    nodo.removeEventListener('playing', alReproducir);
    nodo.removeEventListener('ended', sincronizarReproduccion);
    nodo.pause();
  };
}
