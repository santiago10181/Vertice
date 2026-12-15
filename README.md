# Vértice Intelligence

Sitio público de Vértice. Usa React para construir las páginas, React Router para navegar, Tailwind y CSS para los estilos y Vite para generar el sitio que se publica en Vercel.

## Por dónde empezar

Abre [Inicio.jsx](src/paginas/Inicio.jsx). Las seis etiquetas que aparecen dentro de `return` se leen en el mismo orden que las secciones de la pantalla. Prueba a seguir `Portada` con **F12** en VS Code. Verás cómo recibe el título desde [inicio.js](src/contenido/inicio.js) y lo convierte en un encabezado.

- [Recorrido del código](documentacion/recorrido.md) explica las carpetas, las rutas y cómo viajan los datos entre componentes.
- [Guía de edición](documentacion/edicion.md) muestra cómo modificar la portada, un servicio, una noticia, el equipo o el contacto.

## Dónde hago cada cambio

| Quiero cambiar | Archivo de partida |
| --- | --- |
| Texto, botón o intervalo del video de portada | [inicio.js](src/contenido/inicio.js) |
| Orden de las secciones de Inicio | [Inicio.jsx](src/paginas/Inicio.jsx) |
| Menú, marca, pie de página y contacto | [sitio.js](src/contenido/sitio.js) |
| Orden y enlaces de los servicios | [catalogo.js](src/contenido/servicios/catalogo.js) |
| Contenido de un servicio | [Agentes de IA](src/contenido/servicios/agentesIA.js) · [Software](src/contenido/servicios/software.js) · [EdTech](src/contenido/servicios/edtech.js) · [Ciberseguridad](src/contenido/servicios/ciberseguridad.js) |
| Integrantes, especialidades y fotos | [quienesSomos.js](src/contenido/quienesSomos.js) |
| Artículos y categorías | [noticias.js](src/contenido/noticias.js) |
| Casos de ejemplo de Workspace | [simulaciones.js](src/contenido/simulaciones.js) |
| Valores iniciales y fórmula de horas | [calculadora.js](src/logica/calculadora.js) |
| Texto que se copia o descarga | [resumen.js](src/logica/resumen.js) |
| Colores y tipografía | [base.css](src/estilos/base.css) |
| Rutas, títulos y descripciones de página | [Aplicacion.jsx](src/Aplicacion.jsx) · [metadatos.js](src/logica/metadatos.js) |

## Ejecutar en el computador

Usa **Node.js 22.12 o superior** y **pnpm**. Abre la carpeta que contiene [package.json](package.json) en VS Code y ejecuta en la terminal integrada lo siguiente.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abre la dirección local que indique Vite. Al guardar un archivo de `src` verás los cambios en el navegador. Puedes detener el servidor con **Ctrl + C**.

| Comando | Para qué sirve |
| --- | --- |
| `pnpm test` | Ejecuta todas las pruebas una vez. |
| `pnpm test:watch` | Repite las pruebas relacionadas al guardar cambios. |
| `pnpm build` | Compila el cliente y genera un HTML por ruta, incluido el error 404. |
| `pnpm preview` | Sirve la última compilación local de `dist`. Ejecuta primero `pnpm build`. |

Conserva [pnpm-lock.yaml](pnpm-lock.yaml) junto a `package.json`. Edita el código en `src`. Cada compilación reemplaza el contenido de `dist`.

## Qué funciona sin configuración

Las demostraciones de Workspace usan ejemplos ficticios. El visitante puede calcular tiempos y preparar un resumen en el navegador. El formulario conserva el borrador en memoria mientras la página permanece abierta. El [canal comercial opcional](documentacion/edicion.md#configurar-el-contacto) se configura con `VITE_CONTACT_URL`.

Las notas de los diseños y versiones anteriores siguen disponibles en el [historial del README](https://github.com/santiago10181/Vertice/blob/506109aa1423f2766954159b8e5a801fa6e6e670/README.md).
