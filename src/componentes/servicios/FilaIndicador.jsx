/** Cada pareja de término y valor describe una cifra de alcance del servicio. */
export function FilaIndicador({ etiqueta, valor }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 border-t border-current/60 py-5 sm:py-8">
      <dt className="max-w-[315px] self-center texto-pequeno text-inherit max-[700px]:max-w-[25rem]">
        {etiqueta}
      </dt>
      <dd className="m-0 justify-self-end texto-cifra-compacta whitespace-nowrap text-inherit">
        {valor}
      </dd>
    </div>
  );
}
