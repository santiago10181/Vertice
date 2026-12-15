/** Las fotos de detalle tienen dos alturas según el recorte original. */
export const fotoPanoramica = (nombre, alt, posicion = 'center', height = 338) => ({
  src: `/images/services/detail/${nombre}.webp`,
  alt,
  width: 764,
  height,
  posicion,
});

/** Las miniaturas del catálogo también sirven para las galerías. */
export const fotoCuadrada = (nombre, alt, posicion = 'center') => ({
  src: `/images/services/${nombre}.webp`,
  alt,
  width: 508,
  height: 508,
  posicion,
});
