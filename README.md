# Tres Bandas

App web (PWA) para saber cómo jugar una carambola a tres bandas. Ubicas las tres bolas en la mesa (vista desde arriba) y la app te muestra el recorrido, igual que en las transmisiones:

- a qué diamante apuntar (línea de tiro),
- qué tipo de jugada es (clásico larga–corta–larga, cajón o cabaña, Plus, renversé, tiki, banda previa…),
- qué tome hacer de la primera bola, en octavos, y por qué lado,
- qué efecto usar (0 a 4, a favor o contrario, y altura del taco),
- en las jugadas clásicas, la cuenta del sistema: Salida − Ataque = Llegada; en esas jugadas la mesa numera las bandas largas de 10 en 10 desde la banda corta de referencia y marca la salida en rosado,
- en las larga–corta–larga sin efecto o con efecto 1 que van a la esquina, el sistema de mitades: saliendo de S, atacar la mitad (S ÷ 2) lleva la bola a la esquina; cada punto que se corre el ataque mueve la llegada el doble y cada efecto medio diamante. Su escala va en morado: salida y ataque de 10 en 10 desde la corta de referencia, y la llegada en la corta, de 10 en 10 desde la esquina,
- en las de dos bandas previas (2BP) sin efecto que van primero a la corta y luego a la larga, el sistema del punto medio: se busca el punto por donde la bola llega a la larga junto a la bola 1, se marca la mitad entre mi bola y ese punto, se traza la línea de esa mitad al estrecho y se tira paralelo a ella desde mi bola. En la mesa van en verde lima la línea al estrecho y la paralela, y en blanco la mitad. Comparado con el recorrido calculado queda a 0,04 diamantes en promedio,
- en las 2BP que van primero a la larga y luego a la corta, con efecto 2 o 3 a favor y taco alto, el sistema paraguas: Ataque = Salida − Llegada − Bola2. La llegada sale de una línea (en verde lima) que va de un origen en la primera banda y pasa a ¼ de bola de la bola 1; Bola2 son 5 puntos por diamante de la bola 1 a la tercera banda. Comparado con el recorrido calculado, el ataque queda en promedio a 2 o 3 puntos,
- con qué fuerza,
- en qué diamante pega en cada banda,
- y qué tanto margen de error tiene el tiro (fácil, media, difícil).

Da hasta 6 opciones distintas entre sí (como máximo 2 de banda previa), siempre ordenadas de la más fácil a la más difícil. El orden y la etiqueta fácil/media/difícil salen del mismo puntaje.

Las bolas se pueden ubicar arrastrándolas o con el botón **Foto**: tomas (o escoges) una foto de la mesa y la app encuentra las bolas sola.

Uso: abrir https://snarvaezv.github.io/tres-bandas/ en Safari del iPhone → Compartir → Agregar a inicio.

## Cómo calcula
Prueba 1.800 direcciones de tiro con 9 efectos laterales (de 0 a 4, en cuartos), 6 alturas del taco (tres de ellas debajo del centro, jalando) y 4 fuerzas, y simula el recorrido. Si el mismo tiro sale con varias fuerzas, se queda con la más suave. Se queda con los tiros en que la bola toca tres bandas antes de la segunda bola, y descarta los de más de 6 bandas. Siempre muestra al menos una opción jalando si existe.

Si las bolas están en la posición de salida, solo muestra tiros que tocan primero la roja, como manda el reglamento.

**Física de la bola.** La simulación lleva la velocidad real de la bola: suave 2 m/s, media 3,5, fuerte 5 y muy fuerte 7 m/s.
- Pegarle arriba o abajo le da giro. Mientras el giro no es el de rodar natural, la bola resbala, y el paño la frena y le va quitando ese giro. Por eso **el jalado se pierde con la distancia**: con la bola 1 lejos hay que pegar más fuerte, o ya no se devuelve.
- En el choque, la bola 1 se lleva la velocidad a lo largo de la línea de centros. Tu bola conserva la de costado y su giro, y termina con 5/7 de su velocidad más 2/7 de su giro. Con un choque casi lleno, a tu bola le queda poca energía.
- Después de una banda, la bola ya rueda natural, así que el jalado no pasa de la primera banda.
- La bola pierde velocidad rodando (freno del paño), en cada banda y en el choque. Si no le alcanza para llegar a la segunda bola, el tiro se descarta.
- Si tu bola está pegada a la banda por donde va el taco, hay que levantarlo: no se puede jalar (y cerca de la banda, solo jalar suave). La app no propone esos golpes y marca el tiro como más difícil.
- El margen de error también prueba errores de fuerza de ±10 %.

Los valores del paño (roce al resbalar 0,2 y freno al rodar 0,1 m/s²) son **típicos, estimados**.

El rebote en la banda está **ajustado con los sistemas de carambola** (clásico de Salida − Ataque = Llegada con efecto 4, sistema de mitades sin efecto y la regla de 1,5). Con ese ajuste, los recorridos quedan, en promedio, a 0,14 diamantes de lo que dan los sistemas. También tiene en cuenta que la banda le imprime efecto a la bola.

Para comparar el sistema con el recorrido, las dos cuentas se miden en la nariz de las bandas (el borde del caucho): con esa convención el sistema de mitades queda, en promedio, a 0,2 diamantes del recorrido calculado, el clásico a 1,5 puntos, el 2BP por punto medio a 0,04 diamantes y el paraguas a unos 2 o 3 puntos (solo se muestra cuando la bola 1 está a 2 diamantes o menos de la tercera banda y la salida es de 20 o más, que es donde el sistema funciona).

El margen se mide jugando cada tiro con pequeños errores de puntería (hasta 0,6°), de efecto (medio punto) y de altura del taco, y contando cuántas veces igual se hace la carambola. También castiga los tomes muy finos, el retroceso, la banda previa, la primera bola pegada a la banda (se toca bola y banda casi a la vez), el beso (de la bola 1 con la bola 2 o con mi bola, siguiendo las dos en el tiempo) y las bandas de más.

Los valores siguen siendo **estimados**: cada mesa es distinta. Con el botón de configuración se escoge mesa lenta, normal o rápida, que abre más o menos los ángulos.

Fuentes de los sistemas: maestrodelbillar.com (sistema clásico, mitades, cajones y cabañas, renversé, tiki, paraguas y familias de recorridos).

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
