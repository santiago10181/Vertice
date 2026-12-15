function IconoDistribucion() {
  return (
    <>
      <path d="M20 37V20m0 0-5 5m5-5 5 5" />
      <path d="M20 20V7m0 0-5 5m5-5 5 5" />
      <path d="M16 26H8m0 0 4-4m-4 4 4 4" />
      <path d="M24 26h8m0 0-4-4m4 4-4 4" />
      <circle cx="20" cy="37" r="2" />
    </>
  );
}

function IconoCapas() {
  return (
    <>
      <rect x="6" y="7" width="28" height="28" rx="3" />
      <rect x="10" y="13" width="20" height="23" rx="2" />
      <rect x="6" y="22" width="17" height="14" rx="2" />
      <path d="M10 17h15" />
    </>
  );
}

function IconoBandera() {
  return (
    <>
      <path d="M8 37V5" />
      <path d="M8 9c5-3 10 3 16 0s8 1 10 1v17c-2 0-5-4-10-1s-11-3-16 0" />
      <path d="M8 16c6-3 10 3 16 0 4-2 7 0 10 1M8 23c6-3 10 3 16 0 4-2 7 0 10 1" />
    </>
  );
}

function IconoTrazabilidad() {
  return (
    <>
      <path d="M20 27s-9-6.6-9-13a9 9 0 0 1 18 0c0 6.4-9 13-9 13Z" />
      <path d="m17 13 3-3 3 3-3 3Z" />
      <path d="M14 28h-4l-4 6 3 3h22l3-3-4-6h-4" />
    </>
  );
}

// El contenido elige entre dibujos definidos en este archivo.
const iconosBeneficios = {
  distribucion: IconoDistribucion,
  capas: IconoCapas,
  bandera: IconoBandera,
  trazabilidad: IconoTrazabilidad,
};

/** Selecciona el icono de la tarjeta y usa distribución como valor predeterminado. */
export function IconoBeneficio({ nombre = 'distribucion' }) {
  const Trazos = iconosBeneficios[nombre] ?? IconoDistribucion;

  return (
    <svg
      className="size-10 shrink-0"
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <Trazos />
    </svg>
  );
}
