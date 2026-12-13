# Animación de marca

`hero.mp4` es el clip de Vértice Intelligence de 3,6 segundos. El archivo original ya contiene el logotipo, la razón social y el eslogan. La portada inicia la reproducción en silencio, sin controles, con `playsInline`. Entre inicios transcurren diez segundos. El logotipo permanece en pantalla durante la pausa.

El componente `BrandAnimation` suspende la reproducción fuera de la vista y en pestañas ocultas. Ante un bloqueo, una descarga lenta o la preferencia de reducir el movimiento, el fotograma final conserva la marca visible. En conexiones lentas la reproducción puede empezar cuando se haya cargado el archivo.

Al sustituir el clip, conserva la proporción 16:9 y deja libre el tercio izquierdo. El centro de la marca se sitúa alrededor del 65 % del ancho y el 49 % de la altura. El encuadre móvil se calcula con esas coordenadas. Actualiza también `public/images/hero-poster.jpg` y `public/images/hero-final.webp`. Las rutas y el intervalo entre inicios se encuentran en `src/config/site.js`.

Comprueba que el logo completo quede visible en escritorio y móvil con el primer ciclo, el segundo y la opción de movimiento reducido.
