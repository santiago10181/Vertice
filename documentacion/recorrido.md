# Cómo leer el código de Vértice

[Volver al inicio del proyecto](../README.md) · [Ejemplos de edición](edicion.md)

## Sigue una página de principio a fin

Para entender la portada, abre estos archivos en orden. En VS Code, **Ctrl + P** busca un archivo por nombre, **F12** abre la definición de un símbolo y **Mayús + F12** muestra dónde se usa.

1. [index.html](../index.html) contiene el elemento `#app` y carga [cliente.jsx](../src/cliente.jsx). Este archivo inicia React, importa los estilos y activa la navegación del navegador.
2. [Aplicacion.jsx](../src/Aplicacion.jsx) relaciona cada dirección con una página. Dentro de la ruta principal, `index` elige `Inicio` cuando visitas `/`.
3. [MarcoSitio.jsx](../src/estructura/MarcoSitio.jsx) coloca la cabecera y el pie alrededor de `Outlet`. React Router sustituye ese espacio por la página actual.
4. [Inicio.jsx](../src/paginas/Inicio.jsx) ordena la portada, los servicios, la demostración, la calculadora, el enfoque y el planificador.
5. [Portada.jsx](../src/componentes/inicio/Portada.jsx) recibe `inicio.portada` de [inicio.js](../src/contenido/inicio.js). Recorre `lineasTitulo` con `map` para mostrar cada línea dentro del mismo `h1`.

Un archivo `.jsx` puede combinar JavaScript con etiquetas de interfaz. En `<Portada portada={inicio.portada} />`, `Portada` es la función que dibuja la sección, `portada` es la propiedad que recibe y `inicio.portada` es el dato que le entrega la página. La sintaxis `{...inicio.enfoque}` entrega cada campo del objeto como una propiedad independiente.

## Mapa de responsabilidades

| Carpeta | Qué buscar aquí |
| --- | --- |
| [paginas](../src/paginas) | La composición de cada ruta y el estado que varias secciones necesitan compartir. |
| [contenido](../src/contenido) | Textos, imágenes, ejemplos y catálogos. Los identificadores conectan los datos con enlaces y filtros. |
| [componentes](../src/componentes) | Las partes visibles del sitio, agrupadas por función. |
| [estructura](../src/estructura) | La marca, la cabecera, los menús y el pie que comparten las páginas. |
| [interaccion](../src/interaccion) | Funciones de React que coordinan el navegador, el foco, el movimiento y el video. |
| [logica](../src/logica) | Cálculos, texto del resumen, validación del contacto y metadatos. Se pueden probar sin abrir una página. |
| [estilos](../src/estilos) | Diseño compartido, versiones móviles y reglas de cada sección. |
| [public](../public) | Imágenes, video y otros archivos que se publican con su ruta actual. |
| [pruebas](../pruebas) | Casos de Vitest y una función común para comprobar una página en memoria. |
| [scripts](../scripts) | Generación de los archivos HTML que se publican. |

## Qué archivo responde a cada URL

| Ruta | Página y dato que la controla |
| --- | --- |
| `/` | [Inicio.jsx](../src/paginas/Inicio.jsx) mantiene el servicio elegido y los valores de la calculadora. |
| `/quienes-somos` | [QuienesSomos.jsx](../src/paginas/QuienesSomos.jsx) reúne presentación, galería, equipo y visión. |
| `/servicios?servicio=software` | [Servicios.jsx](../src/paginas/Servicios.jsx) interpreta el parámetro y selecciona una ficha del catálogo. |
| `/servicios/:idServicio` | [DetalleServicio.jsx](../src/paginas/DetalleServicio.jsx) busca la ficha y elige su plantilla. |
| `/noticias?categoria=analisis` | [Noticias.jsx](../src/paginas/Noticias.jsx) filtra por categoría. La opción Todas elimina el filtro. |
| `/noticias/:idNoticia` | [DetalleNoticia.jsx](../src/paginas/DetalleNoticia.jsx) busca el artículo y permite volver a su categoría. |
| Ruta o ficha inexistente | [PaginaNoEncontrada.jsx](../src/paginas/PaginaNoEncontrada.jsx) ofrece volver a Inicio. |

Los segmentos que empiezan con `:` representan una parte variable de la dirección. Por ejemplo, en `/servicios/software` el valor de `idServicio` es `software`. El signo `?` introduce un filtro y `#` señala una sección, como `/#contacto`.

## Cómo se conectan los componentes

| Grupo | Reparto del trabajo |
| --- | --- |
| [Comunes](../src/componentes/comunes) | `Enlace` distingue rutas, anclas y destinos externos. `BotonEnlace` le da aspecto de botón. `CabeceraPagina` presenta un título de página. `SeccionEditorial` y `TituloSeccion` identifican bloques. `Imagen`, `ImagenEditorial` y `TextoConImagen` controlan el encuadre y la composición. `Iconos` reúne la flecha y el símbolo de la marca. |
| [Inicio](../src/componentes/inicio) | `Portada` contiene `AnimacionMarca`. `DemostracionWorkspace` selecciona un caso y `SimuladorAgente` cambia de etapa. `CalculadoraTiempo` recoge los valores y `NuestroEnfoque` presenta el piloto. |
| [Servicios](../src/componentes/servicios) | `SelectorServicios` cambia la opción activa. `PlantillaEditorial` usa franjas fotográficas y beneficios. `PlantillaAplicaciones` usa indicadores y una galería. Ambas comparten `RetoServicio`. |
| [Equipo](../src/componentes/equipo) | `GaleriaEnfoque` presenta las imágenes institucionales. `Equipo` recorre los integrantes y conecta `FichaIntegrante` con `ControlesCarrusel`. |
| [Noticias](../src/componentes/noticias) | `FiltroCategorias` avisa a la página. `ListaNoticias` anuncia el número de resultados y dibuja una `TarjetaNoticia` por artículo. |
| [Proyecto](../src/componentes/proyecto) | `PlanificadorProyecto` alterna entre `FormularioProyecto` y `ResumenProyecto`. Conserva el borrador para que Editar recupere lo escrito. |

En la cabecera, [MenuServicios.jsx](../src/estructura/MenuServicios.jsx) decide cuándo abrir o cerrar el menú. [PanelServicios.jsx](../src/estructura/PanelServicios.jsx) muestra los enlaces. Para cambiar el comportamiento de Escape revisa el primero. Para cambiar la presentación de las tarjetas revisa el segundo.

## Ejemplo de cómo viajan los datos

En Inicio, cambia **Tiempo actual por tarea** de 8 a 9 minutos. Con 480 tareas y 3 minutos con asistencia, el resultado pasa de 40 a 48 horas al mes.

1. [CalculadoraTiempo.jsx](../src/componentes/inicio/CalculadoraTiempo.jsx) lee el control y llama a `alCambiar`.
2. [Inicio.jsx](../src/paginas/Inicio.jsx) guarda los nuevos valores mediante `useState`. React actualiza la calculadora y el planificador con el mismo objeto.
3. [calculadora.js](../src/logica/calculadora.js) calcula `480 × (9 − 3) ÷ 60`. Si el resultado es negativo se muestran horas adicionales.
4. [FormularioProyecto.jsx](../src/componentes/proyecto/FormularioProyecto.jsx) ofrece incluir la estimación. La elección manual del servicio tiene prioridad sobre la sugerencia de la página.
5. [resumen.js](../src/logica/resumen.js) prepara el texto según esa elección. [ResumenProyecto.jsx](../src/componentes/proyecto/ResumenProyecto.jsx) permite copiarlo, descargarlo o volver a editar.

## Comportamientos del navegador

El prefijo `use` identifica un *hook*, una función que utiliza las herramientas de React para compartir comportamiento entre componentes.

| Archivo | Responsabilidad |
| --- | --- |
| [useNavegacionPagina.js](../src/interaccion/useNavegacionPagina.js) | Actualiza el título y la descripción. Mueve el foco al contenido o al ancla sin reiniciar la lectura al filtrar. |
| [useMovimientoReducido.js](../src/interaccion/useMovimientoReducido.js) | Lee la preferencia de movimiento del dispositivo y responde si cambia. |
| [useAparicionSecciones.js](../src/interaccion/useAparicionSecciones.js) | Observa los bloques que aún están fuera de la vista y activa su entrada una sola vez. |
| [useVideoMarca.js](../src/interaccion/useVideoMarca.js) | Coordina tiempos, visibilidad, reproducción y respaldo del logo. |
| [useCarruselHorizontal.js](../src/interaccion/useCarruselHorizontal.js) | Calcula cuánto desplazar la lista y cuándo desactivar cada flecha. |

## Qué ocurre al compilar

`pnpm build` ejecuta Vite y después [generarPaginas.mjs](../scripts/generarPaginas.mjs). El script recorre las rutas de [metadatos.js](../src/logica/metadatos.js) más la página 404. Para cada una, [generarPagina.jsx](../src/generarPagina.jsx) ejecuta los mismos componentes en Node y devuelve HTML, título y descripción.

El navegador recibe el contenido ya visible. `cliente.jsx` conecta React con ese HTML mediante `hydrateRoot`. Si la dirección tiene un filtro de servicio o categoría, o si estás en desarrollo, `createRoot` dibuja la vista que corresponde a la URL.

[vercel.json](../vercel.json) permite abrir las páginas sin la extensión `.html`. Conserva las redirecciones de `/recursos` a `/noticias` y de `/servicios/automatizacion` a `/servicios/agentes-ia`.
