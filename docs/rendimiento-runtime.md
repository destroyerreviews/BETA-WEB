# Consumo de CPU durante el uso de Destroyer Reviews

Se comparó la rama de optimización con el commit `3d9708b`. La mejora más marcada aparece cuando el usuario se detiene después de abandonar una sección animada. La cabecera de la portada y la estrella del blog siguen animándose cuando están a la vista.

## Qué generaba el trabajo

- En `css/styles.css`, el halo del teléfono, el indicador de la campana y el pin del mapa tenían animaciones en pseudoelementos. Pausar la animación del elemento padre dejaba sus pseudoelementos activos. Las cinco tarjetas de confianza, el indicador del método y el brillo de la promoción también podían seguir activos fuera de pantalla.
- En `js/main.js`, el titular rotatorio seguía cambiando texto y midiendo su subrayado fuera de la vista. Las tarjetas de precios registraban dos callbacks de puntero que medían la misma geometría. Su estilo visible usa las coordenadas del foco de la tarjeta. La segunda pareja de variables quedaba sin uso. El controlador de teclado también despertaba el ciclo de Lenis al escribir en un campo.
- En `blogs/index.html`, el ciclo de `initStarField` limpiaba el lienzo y recalculaba posición, brillo y sombra de cada partícula en cada fotograma. Detectaba una pestaña oculta, pero seguía dibujando al desplazarse hasta el final del índice.

## Cambios

Se reutilizó el observador de visibilidad de la portada y se guardaron sus nodos una vez por sección. Las animaciones decorativas y el titular se pausan al salir de la zona visible y se reanudan al regresar. La promoción espera a salir de pantalla. El blog observa el lienzo entero, incluido el margen de su halo, y mantiene como máximo un callback de dibujo pendiente. El desplazamiento por teclado conserva su comportamiento nativo. Las páginas que cargan los recursos compartidos usan una nueva clave de caché.

## Método y resultados

Chrome 158.0.8127.37 en Windows, a 1366 × 768 y con densidad 1. Se usaron dos copias locales, las mismas versiones de los scripts y un único navegador sin ventana visible. Las mediciones de consumo de las pruebas simultáneas se descartaron. En primer plano hubo una sola página abierta. Cada versión se utilizó durante más de diez minutos, navegando entre portada y blog, desplazando la página, pasando el puntero por precios y abriendo y cerrando el carrito. Se hicieron tres pasadas por velocidad. Las ralentizaciones de 4× y 6× son emulaciones de CPU de DevTools.

Cada celda indica **antes → después**. Los tiempos del hilo principal son deltas de `Performance.getMetrics` y los tiempos de CPU de procesos se obtuvieron con `SystemInfo.getProcessInfo`. Estos últimos pueden superar los 1000 ms por segundo al sumar varios hilos. La prueba de desplazamiento duró 1,8 s y recorrió cuatro alturas de pantalla. La prueba de puntero recorrió 30 posiciones. La medición de fotogramas mide intervalos entre callbacks del navegador sin ventana. No mide fotogramas presentados por una pantalla física.

| Mediana de tres muestras por versión | Normal | 4× | 6× |
|---|---:|---:|---:|
| Hilo principal en 60 s al pie de portada (ms) | 28 002,4 → 31,1 | 58 467,8 → 81,0 | 59 302,4 → 99,8 |
| JavaScript en esos 60 s (ms) | 4,8 → 0,5 | 20,1 → 2,0 | 39,2 → 2,2 |
| Reevaluaciones de estilo en esos 60 s | 18 025,0 → 1,0 | 8 579,0 → 1,0 | 5 916,0 → 1,0 |
| Operaciones de layout en esos 60 s | 3 098,0 → 1,0 | 1 280,0 → 1,0 | 938,0 → 1,0 |
| CPU de procesos de renderizado en reposo (ms por segundo) | 538,2 → 21,7 | 1 305,1 → 1 019,0 | 1 223,4 → 1 020,5 |
| CPU del proceso gráfico en reposo (ms por segundo) | 40,2 → 28,1 | 30,6 → 27,7 | 29,6 → 27,3 |
| Hilo principal durante el desplazamiento de 1,8 s (ms) | 1 338,5 → 1 260,9 | 1 803,5 → 1 796,0 | 1 838,8 → 1 822,9 |
| Intervalo mediano entre callbacks de animación al desplazar (ms) | 3,3 → 3,3 | 16,7 → 13,4 | 30,0 → 30,0 |
| Tareas largas durante ese desplazamiento | 0,0 → 0,0 | 0,0 → 0,0 | 2,0 → 1,0 |
| Hilo principal al recorrer una tarjeta de precio (ms) | 96,9 → 71,0 | 552,1 → 309,2 | 1 224,2 → 512,4 |
| Hilo principal al abrir y cerrar el carrito (ms) | 373,2 → 150,1 | 963,9 → 586,8 | 1 030,5 → 662,2 |
| Hilo principal en 3 s al pie del blog (ms) | 1 343,4 → 1,0 | 2 964,4 → 38,1 | 2 982,8 → 6,3 |
| Redibujados del lienzo en esos 3 s | 880,0 → 0,0 | 375,0 → 0,0 | 239,0 → 0,0 |

En una traza separada de cinco segundos, después de visitar las tarjetas de confianza y llegar al pie de página, los eventos de pintura pasaron de **1494 a 0**, los de actualización del árbol de estilos de **1495 a 0** y los de layout de **155 a 0**. Son eventos de traza de Chromium, no porcentajes de uso del equipo.

## Carga, formularios y paneles

Se midió también la carga inicial en un contexto nuevo por prueba. Las interacciones se repitieron tres veces en una sola página móvil de 390 × 844. En el menú se abrió y cerró el desplegable. En los formularios se editaron campos, se cambió la visibilidad de la contraseña y se activó la casilla. En los paneles se alternaron dos pestañas con datos simulados. Las cifras son milisegundos de hilo principal e incluyen el trabajo de renderizado que coincidió con cada interacción.

| Escenario | Normal | 4× | 6× |
|---|---:|---:|---:|
| Carga inicial de la portada | 236 → 241 | 1393 → 1433 | 3056 → 2677 |
| Menú móvil | 259 → 256 | 586 → 570 | 655 → 700 |
| Acceso | 96 → 88 | 401 → 449 | 573 → 538 |
| Registro | 127 → 128 | 538 → 617 | 772 → 662 |
| Panel de cliente | 8 → 9 | 46 → 44 | 72 → 58 |
| Administración | 9 → 12 | 36 → 66 | 133 → 90 |

Los recorridos interactivos breves son sensibles a la fase de las transiciones. La mejora más reproducible se obtuvo en el reposo tras abandonar las secciones animadas. Las cifras de CPU de proceso bajo ralentización incluyen el coste de la emulación.

## Segundo plano y memoria

La prueba de visibilidad mantuvo una página del sitio y una pestaña en blanco. Se verificó `document.visibilityState` al principio y al final de cada minuto oculto. Tiempo de hilo principal durante esos 60 segundos (ms): 1× **22,9 → 42,5**, 4× **12,1 → 337,8**, 6× **17,8 → 451,2**. Las seis muestras volvieron al estado visible y recuperaron la animación del teléfono. Se tomó una muestra completa por versión y velocidad en segundo plano.

Tras forzar la recolección de basura en cada visita, el heap de JavaScript pasó de 3,0 a 3,0 MiB en la versión anterior y de 2,9 a 3,0 MiB en la optimizada. Estas muestras cubren navegación repetida por las dos páginas. No constituyen una prueba de ausencia de fugas en sesiones de mayor duración.

La mediana de memoria dedicada al proceso gráfico, medida por Windows después del minuto de reposo, fue de **120,0 → 120,5 MiB**. En una prueba adicional con una RTX 5070, el motor gráfico más ocupado del proceso de Chrome registró **17,7 % → 17,3 %** ante la cabecera y **0,0 % → 0,0 %** al pie. Son lecturas por proceso y por motor. Las asignaciones de memoria incluyen las cachés del navegador y pueden variar entre ejecuciones.

## Regresión y límites

- Playwright completó 23 comprobaciones por versión en Chromium, Firefox y WebKit. Incluyeron rutas públicas, formularios, navegación del panel de cliente y administración, carrito y checkout. Un flujo con Supabase simulado verificó el registro, el acceso, la redirección y la creación del pedido. Las operaciones sensibles se probaron localmente.
- Se compararon capturas antes y después en móvil y escritorio. Las capturas de acceso, registro y paneles autenticados coincidieron píxel a píxel en el entorno de prueba. En portada y blog hubo diferencias pequeñas en zonas animadas. Las comparaciones usaron instantes fijados o movimiento reducido. No cubren todas las fases de todas las animaciones.
- La estrella visible sigue dibujando un lienzo 2D con sombras y la maqueta de teléfono sigue componiendo gráficos animados con filtros. Ambas requieren trabajo mientras están visibles. Se conservaron su diseño y sus frecuencias originales.
- Los resultados de CPU proceden de Chromium. Las pruebas de Firefox y WebKit fueron funcionales. No se midieron consumo eléctrico, pérdidas de fotogramas en pantalla física, RAM total del sistema ni rendimiento en un portátil real con gráficos integrados. Los resultados de los paneles y la autenticación no cuantifican la latencia o la carga de un servicio Supabase de producción.

Las muestras de primer plano están en [mediciones-cpu.csv](mediciones-cpu.csv).
