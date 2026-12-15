# Guía de edición

[Inicio del proyecto](../README.md) · [Recorrido del código](recorrido.md)

Trabaja con `pnpm dev` abierto. Después de cada cambio revisa la ruta afectada. Antes de publicar, ejecuta `pnpm test` y `pnpm build`.

## Cambiar la portada y el video

En [inicio.js](../src/contenido/inicio.js) busca `portada`. Cada elemento de `lineasTitulo` representa una línea del titular. Para cambiar el botón modifica `accion.etiqueta` y `accion.href`. El enlace `/#servicios` apunta a la sección cuyo `id` es `servicios`.

Para repetir el logo cada quince segundos, cambia `intervaloMs: 10_000` por `intervaloMs: 15_000`. El intervalo se cuenta desde el inicio de cada reproducción. Si eliges un valor nuevo, actualiza también la prueba del intervalo en [componentes.test.jsx](../pruebas/componentes.test.jsx).

El MP4 contiene el logotipo. Consulta las [instrucciones del video](../public/videos/README.md) para reemplazar el archivo y sus dos imágenes de respaldo.

## Editar un servicio

Abre [software.js](../src/contenido/servicios/software.js) y localiza el texto que quieres modificar.

| Campo | Dónde aparece |
| --- | --- |
| `id` | Forma la URL pública. Cambiarlo afecta los enlaces existentes. |
| `titulo` y `tituloCorto` | Selector completo y versión breve de Inicio. |
| `tituloMenu` | Menú, pie de página, lista del formulario y resumen. |
| `resumen` | Menú de servicios y descripción de la página para buscadores. |
| `ejemplo` y `descripcion` | Explicaciones del selector en Inicio y en Servicios. |
| `objetivoEjemplo` | Sugerencia dentro del campo de texto del formulario. |
| `imagen` y `textoAlternativo` | Miniatura del selector y descripción accesible. |
| `pagina.portada` y `pagina.reto` | Título, presentación y problema del servicio en su página individual. |
| `pagina.plantilla` | `editorial` añade beneficios y cierre. `aplicaciones` añade indicadores y galería. |

Para incorporar un servicio, copia una ficha con la plantilla que necesites, cambia el nombre exportado y el `id`, y agrégala al arreglo `fichas` de [catalogo.js](../src/contenido/servicios/catalogo.js). Revisa el número visible y deja un único destacado. El catálogo genera el enlace y los metadatos. Actualiza los casos que enumeran los servicios en [menuServicios.test.jsx](../pruebas/menuServicios.test.jsx), [componentes.test.jsx](../pruebas/componentes.test.jsx) y [detalleServicios.test.jsx](../pruebas/detalleServicios.test.jsx).

## Publicar una noticia

En [noticias.js](../src/contenido/noticias.js) agrega un objeto a `publicaciones` en el lugar en que quieras mostrarlo. Este ejemplo enseña la estructura.

```js
{
  id: 'preparar-un-piloto',
  categoria: 'analisis',
  titulo: 'Cómo preparar un piloto de automatización',
  descripcion: 'Tres preguntas para elegir una tarea del equipo.',
  parrafos: [
    'Empieza con una tarea que se repita y cuyo resultado se pueda revisar.',
    'Acuerda quién revisará el resultado y cómo medirás el tiempo empleado.',
  ],
  servicioRelacionado: '/servicios/agentes-ia',
},
```

Usa un `id` único, en minúsculas y con guiones. Elige `empresa` o `analisis`. La categoría `todas` se reserva para el filtro. Puedes omitir `servicioRelacionado`.

El enlace se crea automáticamente como `/noticias/preparar-un-piloto`. Comprueba la noticia, el filtro y el regreso al listado. Ajusta la cantidad de artículos que verifica [noticias.test.jsx](../pruebas/noticias.test.jsx) cuando amplíes el catálogo.

## Actualizar el equipo o Workspace

- En [quienesSomos.js](../src/contenido/quienesSomos.js), modifica `equipo.integrantes`. La [guía de fotografías](../public/images/team/README.md) incluye el formato de `imagen`.
- En [simulaciones.js](../src/contenido/simulaciones.js), edita el mensaje de entrada, la tarea, la verificación, el borrador, la aprobación y el resultado. Para asignar un icono revisa `iconos` en [DemostracionWorkspace.jsx](../src/componentes/inicio/DemostracionWorkspace.jsx). Los ejemplos son ficticios y se ejecutan localmente.

## Configurar el contacto

Crea `.env.local` junto a `package.json` para probar el canal. Este ejemplo utiliza una dirección de demostración.

```dotenv
VITE_CONTACT_URL=mailto:equipo@example.com
```

También puedes usar una URL de `https://wa.me/` con el indicativo y el número en dígitos o una agenda HTTPS. [contacto.js](../src/logica/contacto.js) valida la dirección. Un correo o WhatsApp puede abrir un borrador con el resumen. La agenda recibe únicamente la visita al enlace.

Reinicia `pnpm dev` después de cambiar la variable. Para publicar, configúrala en el entorno de Vercel correspondiente y vuelve a compilar. Usa solo destinos comerciales públicos. El navegador recibe el valor de las variables `VITE_`.

Sin un destino válido, la cabecera ofrece **Planear mi proyecto** y el resumen se puede editar, copiar o descargar.

## Localizar los estilos

| Si vas a cambiar | Revisa en [src/estilos](../src/estilos) |
| --- | --- |
| Tipografía, colores y foco del teclado | [base.css](../src/estilos/base.css) |
| Márgenes, botones, menú y pie | [estructura.css](../src/estilos/estructura.css) |
| Columnas y separación de los bloques | [secciones.css](../src/estilos/secciones.css) |
| Encuadre de la marca y animaciones | [portada.css](../src/estilos/portada.css) y [movimiento.css](../src/estilos/movimiento.css) |
| Workspace, calculadora o resumen | [simulador.css](../src/estilos/simulador.css), [calculadora.css](../src/estilos/calculadora.css) y [proyecto.css](../src/estilos/proyecto.css) |
| Páginas interiores, catálogo y artículos | [editorial.css](../src/estilos/editorial.css), [servicios.css](../src/estilos/servicios.css) y [noticias.css](../src/estilos/noticias.css) |

Algunas reglas están directamente en `className`. Por ejemplo, `md:grid-cols-2` es una utilidad de Tailwind y `texto-titulo` está definida en `base.css`. Busca el nombre con **Ctrl + Mayús + F**.

## Convenciones para ampliar el proyecto

- Nombra componentes y páginas en español con mayúscula inicial, como `FichaIntegrante.jsx`. Usa minúscula inicial en variables y funciones, como `servicioSugerido` y `calcularHoras`.
- Conserva los nombres de las API, los atributos de HTML y React, las utilidades de Tailwind, las rutas públicas y el prefijo `use` de los *hooks*.
- Pon el comportamiento específico en la carpeta de su sección. Mueve a `componentes/comunes` las piezas que usan varias áreas.
- Si añades una página independiente, crea su archivo en `paginas`, declara su ruta en [Aplicacion.jsx](../src/Aplicacion.jsx) y registra su título y descripción en [metadatos.js](../src/logica/metadatos.js). Si pertenece al menú, actualiza [sitio.js](../src/contenido/sitio.js).
- Para probar una URL usa `renderizarRuta` de [renderizar.jsx](../pruebas/renderizar.jsx). Para probar un componente aislado usa `renderizar`. El comando `pnpm test:watch proyecto` permite trabajar solo con las pruebas del planificador.

## Revisión antes de publicar

1. Abre la página desde el menú y recárgala directamente en el navegador.
2. Comprueba que el texto se lea en móvil y escritorio. Prueba Tab, Escape, los filtros y el botón Atrás.
3. En Inicio revisa el logo, la simulación, la calculadora y el resumen con y sin estimación.
4. Ejecuta las pruebas y compila. Revisa el resultado con `pnpm preview`. Las redirecciones de [vercel.json](../vercel.json) se comprueban en Vercel.
