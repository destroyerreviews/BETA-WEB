# Rendimiento de los efectos visibles

La referencia es el commit `f057d48`. La intervención anterior sí redujo el coste de las secciones fuera de pantalla. Por ejemplo, al pie de portada se habían medido 31 ms de trabajo del hilo principal durante un minuto. Esa cifra no representaba la experiencia de un visitante que deja abierta la cabecera o el índice del blog. En la nueva referencia, con la pestaña en primer plano y sin interacción, el hilo principal dedicaba 461 ms por segundo a la cabecera y 612 ms por segundo al índice del blog.

## Localización de los costes

Las pruebas de aislamiento desactivaron temporalmente un efecto o grupo de efectos en la misma página. El orden depende de la métrica elegida. Los costes de efectos que comparten superficies de composición no son aditivos.

1. **Estrella del blog, JavaScript.** En `blogs/index.html`, `initStarField.draw` limpiaba el lienzo y volvía a calcular partículas, brillos y sombras en cada fotograma. Al detener solo el dibujo, el trabajo del hilo principal bajó de aproximadamente 463 a 1 ms/s. El halo y el icono de búsqueda seguían produciendo actividad gráfica. Al detener también esas animaciones, el proceso gráfico se acercó al reposo.
2. **Teléfono de portada, renderizado y composición.** En `css/styles.css` coincidían la flotación del teléfono, dos trazos SVG con sombras animadas, el pulso del pin, el halo y las notificaciones. Detener por separado un efecto dejaba los demás activos. Detener el grupo redujo la mediana del hilo principal de 486 a 121 ms/s en el diagnóstico corto. La actividad JavaScript durante ese diagnóstico fue inferior a 1 ms/s.
3. **Tarjetas de confianza, precios e indicador del método, composición.** Cada sección se midió tras una nueva navegación, con y sin sus animaciones decorativas. La siguiente tabla muestra tiempo de CPU del **proceso gráfico** en ms/s. Es trabajo de sus hilos de CPU, una medida distinta del porcentaje de ocupación del chip gráfico. Los testimonios siguen desplazándose en la versión final.

| Sección visible | Referencia | Referencia con animaciones pausadas | Versión optimizada |
|---|---:|---:|---:|
| Tarjetas de confianza | 1 224,3 | 35,5 | 23,8 |
| Precios | 901,0 | 38,7 | 24,1 |
| Testimonios | 909,7 | 36,2 | 504,4 |
| Indicador del método | 771,0 | 52,4 | 22,1 |

4. **Titular rotatorio, geometría y pintura.** Tras corregir los efectos anteriores, la transición de anchura y posición del subrayado aún provocaba cientos de operaciones de layout en ventanas de nueve segundos que incluían cambios de palabra. Se compararon el estilo existente, la escala horizontal y la escala con fundido sin desenfoque. Las tres alternativas mantuvieron el mismo texto y los mismos tiempos de rotación.

## Qué cambió

- La luz de cada tarjeta de precios conserva el color del pack y se enciende al pasar el puntero o al enfocar su contenido. Su centro queda a la misma altura que en la interacción por teclado.
- El teléfono conserva la maqueta, su inclinación, la iluminación azul y el dibujo inicial de las gráficas. Una vez presentado, el dispositivo permanece en su posición. La banda promocional realiza una pasada de brillo al entrar.
- El lienzo del blog conserva su última imagen en reposo. Se actualiza al cambiar de tamaño y al mover el puntero. La respuesta de las partículas se limita a unas 30 actualizaciones por segundo mientras hay movimiento y se detiene después de 850 ms de asentamiento. Al ocultarse se cancelan las tareas pendientes. El modo de movimiento reducido conserva una imagen estable.
- Las motas de precios, las capas de confianza y el punto luminoso del método mantienen su posición de reposo y sus respuestas al pasar el puntero. Las tarjetas móviles de testimonios conservan el desplazamiento automático con un fondo ligeramente más opaco que sustituye el desenfoque del contenido que pasa detrás.
- El subrayado del titular se ajusta mediante escala y traslación. Las palabras mantienen el desplazamiento vertical y el fundido. Se retiró el desenfoque durante ese breve cambio.
- Se retiraron observaciones de elementos que ya son estáticos. Las páginas comparten la nueva clave de caché del CSS y JavaScript. La implementación usa eventos de visibilidad, interacción y tamaño. No requiere clasificar equipos ni monitorizar continuamente su rendimiento.

## Mediciones antes y después

Chrome 158, Windows, RTX 5070, 1366 × 768 y densidad 1. Se usó un único navegador sin ventana visible y una sola página del sitio. Se compararon dos copias locales con los mismos datos, scripts y condiciones. Cada versión se utilizó durante más de diez minutos. Las celdas muestran la mediana de tres muestras por condición. En primer plano, cada muestra de portada y blog duró 60 s a velocidad normal y 40 s con ralentización 4×. También se midió una página en blanco en cada pasada. Tras la última corrección del titular se repitieron las seis muestras de portada y sus interacciones.

| Escenario y medición | Velocidad normal | CPU 4× |
|---|---:|---:|
| Página en blanco · hilo principal (ms/s) | 0,2 → 0,2 | 0,7 → 0,7 |
| Portada · hilo principal (ms/s) | 461,2 → 6,9 | 978,0 → 16,7 |
| Portada · CPU de renderizado (ms/s) | 820,8 → 43,6 | 1 491,6 → 1 023,0 |
| Portada · motor gráfico más ocupado (%) | 17,6 → 3,6 | 17,9 → 8,4 |
| Blog · hilo principal (ms/s) | 612,1 → 0,4 | 988,7 → 1,3 |
| Blog · JavaScript (ms/s) | 414,9 → 0,0 | 695,2 → 0,0 |
| Blog · CPU de renderizado (ms/s) | 818,9 → 1,5 | 1 363,5 → 994,6 |
| Blog · motor gráfico más ocupado (%) | 6,5 → 0,0 | 4,6 → 0,0 |
| Blog · redibujados por muestra | 17 452,0 → 0,0 | 4 224,0 → 0,0 |
| Blog con puntero · hilo principal (ms/s) | 269,1 → 45,8 | 553,3 → 166,7 |
| Precios con puntero antes de fijar la luz · hilo principal (ms/s) | 949,3 → 944,6 | 1 041,3 → 1 013,4 |
| Carrito · hilo principal (ms/s) | 580,9 → 399,1 | 978,8 → 910,6 |
| Desplazamiento · intervalo p95 entre callbacks (ms) | 6,8 → 6,7 | 33,1 → 23,3 |
| Portada · evento load (ms) | 59,4 → 55,9 | 542,2 → 399,6 |
| Blog · evento load (ms) | 39,9 → 62,0 | 225,3 → 165,8 |

Los ms/s de proceso suman CPU de varios hilos. El contador de GPU se obtuvo en Windows para el motor más ocupado del proceso gráfico. Es una muestra puntual. La ralentización de DevTools introduce coste propio, incluso en una página en blanco. El evento de carga local del blog aumentó de 39,9 a 62,0 ms a velocidad normal y bajó con ralentización. La prueba de desplazamiento recorrió cuatro alturas de pantalla en 1,8 s y el p95 indica el intervalo por debajo del cual cayó el 95 % de los callbacks.

## Coste del foco de las tarjetas de precios

El recorrido corto de 30 movimientos de la tabla anterior coincidía con la entrada en la sección. Para aislar la luz de la tarjeta se recorrieron 60 posiciones a lo largo de dos segundos después del asentamiento visual, tres veces por condición. Primero se probó a fijar el centro del degradado mediante CSS. En la implementación final se retiraron además la lectura de geometría, el callback por fotograma y las escrituras de estilos asociadas al movimiento del puntero. El mismo degradado aparece al pasar el puntero o al enfocar un botón por teclado y toma el color de cada pack.

| Trabajo del hilo principal durante el movimiento (ms/s) | Foco móvil | Prueba de foco fijo mediante CSS | Implementación final |
|---|---:|---:|---:|
| Velocidad normal | 153,8 | 126,5 | 16,8 |
| CPU 4× | 599,5 | 334,3 | 83,1 |

La implementación definitiva se volvió a probar a 390 y 1366 px en Chromium, Firefox y WebKit. En los seis casos el botón enfocado mostró la luz de su pack y la tecla Intro añadió el producto al carrito.

## Interacciones móviles

Mediana de tres interacciones a 390 × 844, expresada en milisegundos de trabajo del hilo principal durante cada recorrido. Las muestras incluyen las transiciones de la interfaz y se tomaron antes del último ajuste del titular.

| Recorrido | Velocidad normal | CPU 4× |
|---|---:|---:|
| Abrir y cerrar el menú | 323,0 → 139,0 | 621,0 → 884,0 |
| Editar el formulario de acceso | 176,0 → 115,0 | 484,0 → 1 629,0 |
| Editar el formulario de alta | 262,0 → 214,0 | 674,0 → 951,0 |
| Cambiar de pestaña en el panel de cliente | 12,0 → 11,0 | 70,0 → 123,0 |
| Cambiar de vista en administración | 27,0 → 14,0 | 294,0 → 119,0 |

Los recorridos interactivos breves fueron variables. Con CPU 4× aumentó el coste medido del menú, el acceso y el panel de cliente. Las mediciones no demuestran una aceleración general de los formularios o los paneles.

## Memoria y trazas

| Escena | Heap JS (MiB) | Memoria gráfica dedicada (MiB) | Memoria privada de los renderizadores en la traza (MiB) |
|---|---:|---:|---:|
| Portada | 4,6 → 3,7 | 197,8 → 144,7 | 161,9 → 125,2 |
| Blog | 9,3 → 5,6 | 73,8 → 77,2 | 179,8 → 132,4 |

La memoria gráfica dedicada del blog subió en esta muestra, mientras que su heap de JavaScript y la actividad del motor gráfico bajaron. La mejora de CPU no implica que se liberen todas las superficies que conserva el navegador.

En trazas independientes de cuatro segundos se contaron los eventos de Chromium. Un evento DroppedFrame del navegador sin ventana no equivale a una medición de lo que presenta un monitor físico.

| Escena | Pinturas | Tareas de rasterización | Layouts | Fotogramas descartados en la traza | Recolecciones menores de basura |
|---|---:|---:|---:|---:|---:|
| Portada | 1502 → 8 | 927 → 5 | 142 → 1 | 607 → 15 | 0 → 0 |
| Blog | 0 → 0 | 0 → 0 | 0 → 0 | 190 → 0 | 86 → 0 |

En la prueba de segundo plano se abrió una sola página del sitio y una pestaña en blanco. Se verificó el estado oculto al inicio y al final de cada muestra de 15 s. Mediana del hilo principal a velocidad normal: **2,5 → 136,8 ms**. Con CPU 4×: **12,9 → 175,8 ms**. Las ocho muestras recuperaron la visibilidad. Estas medidas se tomaron antes del último ajuste del titular. Después de ajustar el titular se repitieron las ocho muestras alternando el orden de las versiones. El trabajo del hilo principal por 15 s ocultos pasó de **46,5 a 52,1 ms** a velocidad normal y de **147,4 a 293,3 ms** con CPU 4× (referencia → optimizada). Las ocho muestras volvieron al estado visible. Durante las ventanas ocultas no se registró ejecución JavaScript, recálculo de estilos ni layout. La dispersión de estas pruebas impide atribuir una mejora estable al segundo plano.

## Validación y límites

- Se compararon capturas a 390 y 1366 px de portada, precios, confianza y blog. Se comprobó que la estrella responde al puntero, deja de dibujar al detenerse y respeta el movimiento reducido. La rotación de palabras y el ajuste del subrayado se comprobaron en seis combinaciones de navegador y tamaño.
- Chromium, Firefox y WebKit completaron 22 recorridos por motor de rutas públicas, formularios, carrito, checkout y paneles. Con Supabase simulado se verificaron el alta, el acceso, la redirección y la creación de pedidos. WebKit registró una carga cancelada del SDK local durante el recorrido de navegación. Las verificaciones funcionales de ese motor finalizaron correctamente. Se ejercitaron también menús, edición de campos y cambios de pestaña de los paneles con CPU normal y 4×.
- Los testimonios en movimiento y las transiciones visibles del titular siguen usando recursos. Se mantuvo la lectura automática y la rotación del contenido. El blog conserva trabajo puntual durante la interacción. El tiempo de carga y las interacciones breves varían entre pasadas.
- La CPU de ejecución y los contadores gráficos corresponden a Chromium. No se midieron vatios, autonomía, rendimiento sobre gráficos integrados físicos ni carga del backend de producción. Las medidas de memoria son muestras, no una prueba de ausencia de fugas en sesiones indefinidas.

En el CSV, los tiempos de ejecución, estilo y layout se expresan en ms/s. `long` cuenta tareas largas, `draw` llamadas a borrar el lienzo y `LayoutCount` operaciones de layout durante la muestra. `heap` y los contadores de memoria gráfica están en bytes.

[Muestras individuales en CSV](mediciones-efectos-visibles.csv)
