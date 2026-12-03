# Tres Bandas

App web (PWA) para saber cómo jugar una carambola a tres bandas. Ubicas las tres bolas en la mesa (vista desde arriba) y la app te muestra el recorrido, igual que en las transmisiones:

- a qué diamante apuntar (línea de tiro),
- qué tipo de jugada es (clásico larga–corta–larga, cajón o cabaña, Plus, renversé, tiki, banda previa…),
- qué tome hacer de la primera bola, en octavos, y por qué lado,
- qué efecto usar (0 a 4, a favor o contrario, y altura del taco),
- en las jugadas clásicas, la cuenta del sistema: Salida − Ataque = Llegada,
- con qué fuerza,
- en qué diamante pega en cada banda,
- y qué tanto margen de error tiene el tiro (fácil, media, difícil).

Da hasta 6 opciones distintas entre sí: primero las de bola directa y al final hasta 2 de banda previa.

Uso: abrir https://snarvaezv.github.io/tres-bandas/ en Safari del iPhone → Compartir → Agregar a inicio.

## Cómo calcula
Prueba 1.800 direcciones de tiro con 9 efectos laterales (de 0 a 4, en cuartos) y 4 alturas, y simula los rebotes. Se queda con los tiros en que la bola toca tres bandas antes de la segunda bola, y descarta los de más de 6 bandas.

El rebote en la banda está **ajustado con los sistemas de carambola** (clásico de Salida − Ataque = Llegada con efecto 4, sistema de mitades sin efecto y la regla de 1,5). Con ese ajuste, los recorridos quedan, en promedio, a 0,14 diamantes de lo que dan los sistemas. También tiene en cuenta que la banda le imprime efecto a la bola.

El margen se mide jugando cada tiro con pequeños errores de puntería (hasta 0,6°), de efecto (medio punto) y de altura del taco, y contando cuántas veces igual se hace la carambola. También castiga los tomes muy finos, el retroceso, la banda previa, el beso y las bandas de más.

Los valores siguen siendo **estimados**: cada mesa es distinta. Con el botón de configuración se escoge mesa lenta, normal o rápida, que abre más o menos los ángulos.

Fuentes de los sistemas: maestrodelbillar.com (sistema clásico, mitades, cajones y cabañas, renversé, tiki, paraguas y familias de recorridos).

El ícono está en `icono.svg`; los PNG (180, 192 y 512) salen de ese archivo.

No usa librerías externas ni internet: funciona sin señal después de abrirla una vez.
