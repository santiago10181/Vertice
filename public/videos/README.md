# Animación de marca

El archivo `hero.mp4` dura 3,6 segundos e incluye el logo, la razón social y el eslogan. La reproducción es automática, en silencio y dentro de la portada. Entre dos inicios transcurren diez segundos. Durante la pausa se ve el último fotograma.

| Parte | Dónde se controla |
| --- | --- |
| Rutas de los archivos y tiempo entre inicios | [inicio.js](../../src/contenido/inicio.js) en `portada.video` |
| Video, imagen de respaldo y estelas | [AnimacionMarca.jsx](../../src/componentes/inicio/AnimacionMarca.jsx) |
| Temporizadores y eventos del navegador | [useVideoMarca.js](../../src/interaccion/useVideoMarca.js) |
| Encuadre, degradado y disposición en móvil | [portada.css](../../src/estilos/portada.css) |

La reproducción se suspende fuera de la vista y en pestañas ocultas. Si la carga tarda más de 2,5 segundos, se muestra el fotograma final mientras llegan los datos. También se usa cuando el navegador bloquea la reproducción o el visitante prefiere reducir el movimiento.

## Sustituir el clip

1. Guarda el MP4 en esta carpeta. Conserva la proporción 16:9 y deja espacio a la izquierda para el texto. El encuadre actual centra la marca cerca del 65 % del ancho y el 49 % de la altura.
2. Actualiza `public/images/hero-poster.jpg` y `public/images/hero-final.webp`. El primero acompaña la carga y el segundo conserva la marca cuando el video no se reproduce.
3. Si cambias los nombres, actualiza `inicio.portada.video` y el fondo de `.video-marca::before` en `portada.css`.
4. Comprueba dos ciclos en escritorio y móvil. Activa la reducción de movimiento y confirma que el logo siga completo.
