/** El contenedor determina la proporción. La posición controla el encuadre de la foto. */
export function Imagen({
  src,
  alt,
  width = undefined,
  height = undefined,
  className = '',
  loading = 'lazy',
  posicion = 'center',
}) {
  const tratamiento = src?.startsWith('/images/services/') ? 'imagen-servicio' : '';
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading === 'eager' ? 'eager' : 'lazy'}
      decoding="async"
      style={{ objectPosition: posicion }}
      className={`block h-full w-full object-cover ${tratamiento} ${className}`}
    />
  );
}
