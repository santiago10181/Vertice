/** Flecha decorativa del menú, las listas y el carrusel. */
export function IconoFlecha() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-[18px] w-[18px] transition-transform duration-200 ease-enfasis motion-reduce:transform-none group-hover/cta:translate-x-0.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4.75 12h14.5m-6-6 6 6-6 6" />
    </svg>
  );
}

/** Símbolo decorativo junto al nombre de Vértice Workspace. */
export function SimboloMarca() {
  return (
    <img
      className="block size-[38px] shrink-0 object-contain"
      src="/images/vertice-mark.png"
      alt=""
      aria-hidden="true"
    />
  );
}
