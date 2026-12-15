# Fotografías del equipo

Guarda aquí los retratos autorizados en WebP. Se recomienda una proporción vertical de 4:5, por ejemplo 800 × 1000 píxeles. Puedes usar el identificador de cada integrante como nombre de archivo.

En [quienesSomos.js](../../../src/contenido/quienesSomos.js) busca `equipo.integrantes` y sustituye `imagen: null` por el objeto correspondiente.

```js
imagen: {
  src: '/images/team/felipe-marino.webp',
  alt: 'Retrato de Felipe Mariño',
  width: 800,
  height: 1000,
  posicion: '50% 35%',
},
```

Usa las dimensiones reales del archivo y ajusta `posicion` para encuadrar el rostro. La ruta comienza en `/images/` porque Vite sirve el contenido de `public` desde la raíz.

Mientras `imagen` sea `null`, [FichaIntegrante.jsx](../../../src/componentes/equipo/FichaIntegrante.jsx) mostrará iniciales. Al incorporar una foto, actualiza la expectativa de iniciales en [equipo.test.jsx](../../../pruebas/equipo.test.jsx) y revisa el carrusel en móvil.
