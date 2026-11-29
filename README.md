# Tres Bandas

App web (PWA) para saber cómo jugar una carambola a tres bandas. Ubicas las tres bolas en la mesa (vista desde arriba) y la app te muestra el recorrido, igual que en las transmisiones:

- a qué diamante apuntar (línea de tiro),
- qué grosor tomar de la primera bola y por qué lado,
- qué efecto usar (lateral en rayas y altura del taco),
- con qué fuerza,
- en qué diamante pega en cada banda,
- y qué tanto margen de error tiene el tiro (fácil, media, difícil).

Da hasta 6 opciones ordenadas de la más fácil a la más difícil, incluidas las de banda primero.

Las bolas se pueden ubicar arrastrándolas o con el botón **Foto**: tomas (o escoges) una foto de la mesa y la app encuentra las bolas sola.

Uso: abrir https://snarvaezv.github.io/tres-bandas/ en Safari del iPhone → Compartir → Agregar a inicio.

## Cómo calcula
Prueba 1.800 direcciones de tiro con 7 efectos laterales y 7 alturas (tres de ellas debajo del ecuador, jalando), simula los rebotes en las bandas y se queda con los tiros en que la bola toca tres bandas antes de la segunda bola. Entre más direcciones seguidas sirvan para el mismo recorrido, más fácil es el tiro. Siempre muestra al menos una opción jalando si existe.

Si las bolas están en la posición de salida, solo muestra tiros que tocan primero la roja, como manda el reglamento.

La fuerza se estima con la velocidad de salida que necesita el tiro (suave hasta 2 m/s, media hasta 3,5, fuerte hasta 5, muy fuerte hasta 7), con un freno del paño **estimado**.

Los rebotes y el efecto usan un modelo simplificado (valores **estimados**). Con el selector *Mesa* (lenta, normal, rápida) se ajusta qué tanto abren las bandas.

## Cómo lee la foto
1. Busca el paño por su color (el que más se repite en el centro de la foto) y saca sus cuatro bordes como rectas. Las esquinas salen de cruzar esas rectas, así que pueden estar tapadas por una persona o un taco, o quedar por fuera de la foto.
2. Con las cuatro esquinas y las medidas de la mesa (2,84 × 1,42 m) corrige la perspectiva y calcula desde dónde se tomó la foto.
3. Corrige dos detalles de altura: el centro de la bola está 3 cm por encima del paño, y en la banda del lado del jugador se ve la nariz del caucho (37 mm de alto) en vez de la base. El alto de la nariz y cuánto sale la base del caucho son valores **estimados**.
4. Busca las bolas por color (blanca, amarilla, roja).
5. Verifica con los diamantes de la baranda: los ubica en la foto y mide qué tanto caen sobre su marca. Ese número es el error que se muestra.

Antes de usar las posiciones se muestra la foto con el paño y las bolas marcados. Ahí se puede girar la mesa 180° si quedó al revés. Las bolas se pueden corregir después arrastrándolas. La foto no se guarda.

Funciona mejor de pie en una esquina o detrás de una banda corta, con toda la mesa en la foto y la cámara normal (1×), no la gran angular (0,5×).

El ícono está en `icono.svg`; los PNG (180, 192 y 512) salen de ese archivo.

No usa librerías externas ni internet: funciona sin señal después de abrirla una vez.
