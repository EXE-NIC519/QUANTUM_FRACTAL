# Ciudad Cubo 2003

Juego 3D de mundo abierto. Creás tu personaje, hacés encargos para Don Muzzarella, aprendés oficios y jugás con amigos en una ciudad de cubos.

- **Jugar:** abrí `dist/index.html`. Es un solo archivo y funciona sin internet.
- **Versión original de Nicolás:** `original/barrio-cubo.html`.

## Controles
| Acción | Celular | Computadora |
|---|---|---|
| Moverse | Joystick | WASD o flechas |
| Mirar | Deslizar la pantalla | Arrastrar el mouse |
| Acción (entrar, hablar, subir) | Botón rosa | E |
| Saltar / volar (▼ para bajar) | Botones | Espacio / V (Q para bajar) |
| Vehículos / celular / cámara / mapa | Botones | B / F / C / M |

## Código
- `src/world.js`: mapa, locales y objetos
- `src/zonas.js`: aeropuerto, universidad, estadios y alturas
- `src/engine.js`: gráficos 3D, cielo, mar y luces
- `src/entities.js`: personajes, autos y animales
- `src/game.js`: misiones, policía, tránsito, guardado y sonido
- `src/ui.js`: pantalla, controles y minijuegos
- `src/mundo.js` y `src/mundo2.js`: doce ciudades, monumentos e interiores
- `src/tierra.js`: continentes (generado con `tools/tierra.mjs`, datos de Natural Earth, dominio público)
- `src/social.js`: amigos, juntadas, vecinos, fotos y policía 911
- `src/vivir.js`: vehículos, súper, banco, cumpleaños y vóley
- `src/juegos.js` y `src/ajedrez.js`: juegos con amigos y vecinos, ciber y ajedrez
- `src/lugares.js`: peluquería, gimnasio y globo terráqueo
- `src/vida.js`: trámites del aeropuerto, carreras y empleos
- `src/mundo3.js`: barrios nuevos, comidas, centro espacial y Luna
- `src/personaje.js`: editor de personaje, valores y situaciones
- `src/sitios.js`: estallido, restaurantes, cocina, La Bajada, monumentos, cohete y Luna
- `src/oficios.js`: veterinaria, arquitectura y bomberos
- `src/mundo4.js`: paseo Mundo Gamer y terreno de bloques
- `src/gamer.js`: Pío Furia, Cubo Dash, Zona Final y Pupo (versiones propias, sin material de los originales)
- `src/pio.js`: los 120 niveles de Pío Furia en 12 mundos. Salvo los 5 primeros, cada uno se arma a partir de una semilla elegida por prueba; `node test/pio.cjs` comprueba que no se caigan solos y que se puedan ganar
- `src/locales.js`: interior propio de la pizzería y la heladería, almacén de Doña Tota, preparar pedidos, dar el vuelto y marcas en las puertas
- `src/mundo9.js`: terrenos de la versión 24 (granja, central de fusión, salas interiores)
- `src/ciencia.js`: doce experimentos con cuentas reales y la central de fusión (en la vida real todavía no alimenta ciudades)
- `src/lab26.js`: red neuronal que aprende con ejemplos del jugador, diseño de cohetes por etapas y ola de luz de la central
- `src/nave.js`: misión de la nave nodriza y vuelo 3D por el sistema solar
- `src/guardian.js`: dron que te cuida y videos en la compu del ciber
- `src/granja.js`, `src/tiendas.js`, `src/robots.js`: animales y cultivos; celulares y ropa; robots en las veredas y show de drones
- `src/aventura.js`: experiencia, desafíos, cubos dorados, Cubo Veloz, Cubos que se suman y el robot impostor
- `src/progreso.js`: niveles y desbloqueos, tres estrellas por misión, dificultad gradual, zonas con jefe, logros y vitrina (`node test/progreso.cjs`)
- `src/bloques.js`: construir y romper en 3D
- `src/chistes.js`: comediantes, chistes y álbum de memes
- `src/mundo5.js`: Villa Olímpica, terrenos nuevos y locales de oficios
- `src/pampa.js`: continente de 9000 × 9000 calculado por funciones (relieve, rutas, vías, 72 ciudades y pueblos)
- `src/himno.js`: Himno Nacional con letra sincronizada. Música opcional en `assets/himno.mp3` (todavía falta): Banda de la Marina de EE. UU., dominio público (Wikimedia Commons, «Himno Nacional Argentino instrumental.ogg»)
- `src/arbol.js`: Árbol Neuronal (AFNG), red simulada de 13 agentes con control humano
- `src/rumores.js`: Red vecinal, los vecinos se pasan datos y hay que distinguir testigos de rumores
- `src/crisis.js`: Defensa Civil, simulacros de inundación, terremoto, huracán, tornado, calor y frío
- `src/brigada.js`: alerta temprana (tres mediciones, una puede fallar) y brigada solidaria, también en línea
- `src/mundo7.js` y `src/gobierno.js`: vivero y farmacia por dentro, pantallas con agentes simulados y Consejo de la ciudad
- `src/graficos.js`: relieve, reflejos, lluvia en la calle, hojas y resplandor, en tres niveles
- `src/gps.js`: brújula, recorridos a pie de calle e indicaciones con voz
- `src/continente.js`: dibujo del continente y minimapa local
- `src/mundo6.js`: locales de ciudad grande, terminal de trenes y casa por fuera
- `src/viajes.js`: tren, CuboViaje (auto a pedido), crucero, embarcaciones, mapa grande y tránsito con conductores
- `src/heroes.js`: Héroes del barrio (Turbina, Don Puchero, Carayá y Ponchazo) y bandas nuevas
- `src/cine.js`: ocho cortos animados propios, parodias originales
- `src/urbe.js`: batidos, museo, electrodomésticos, shopping y demás locales
- `src/invasion.js`: invasión extraterrestre, defensa con vecinos, aliados de Saturno, láseres y rayos de tormenta
- `src/equipo.js`: la misma invasión entre varios celulares conectados
- `src/marte.js`: Marte, explorador, recursos y base
- `src/dinos.js`: portal del tiempo y dinosaurios
- `src/carta.js`: salones de comida, carta con mozo, reservas, cuenta y propina
- `src/castillo.js`: castillo medieval con laguna, cocodrilos, dragón, duelos, justa, carrera y destreza (el terreno está en `cast5`, en `pampa.js`)
- `src/singular.js`: simulación de la singularidad en el Árbol Neuronal
- `voces/`: `frases.cjs` junta lo que dicen los personajes y `graba.py` lo graba. El resultado queda en `assets/voces.*` y `build.mjs` lo mete en el juego. Si cambiás un diálogo, hay que volver a grabarlo; si no, habla la voz de respaldo
- `src/voz.js`: voz propia, hecha con cuentas, para celulares sin voz. Solo español
- `src/idioma.js`: español, inglés, portugués, italiano, francés y alemán, voz o letras por personaje, lectura de menús y tamaño de letra. Para traducir más, sumá líneas a `DIC`
- `src/estaciones.js`: estaciones, nieve, Navidad, aves y mascotas adoptadas
- `src/deportes.js`: Juegos Cubolímpicos, tiro, arco y Apilar cubos
- `src/sociedad.js`: once oficios más
- `src/red.js`: juego en línea
- `src/inicio.js`: arranque y bucle principal

## Juego en línea
- **Sala:** al abrir el juego desde su enlace de Claude. Entran quienes tienen cuenta e invitación.
- **Conexión directa (WebRTC):** en el archivo suelto. Se intercambian dos códigos, por ejemplo por WhatsApp. Usa un servidor STUN público de Google para que los teléfonos se encuentren y no hay servidor de respaldo, así que en algunas redes no conecta.
- No hay chat libre. Lo que llega de otros jugadores pasa por `estadoOk`.

Para agregar una misión, sumá una línea a la lista `M` en `src/game.js`.

Compilar: `npm install && npm run build`. Pruebas (requieren Playwright): `node test/reglas.cjs`, `partida`, `lugares`, `aeropuerto`, `vida`, `salas`, `social`, `vivir`, `fiesta`, `ajedrez`, `nuevo`, `nuevo2`, `gamer`, `bloques` y `linea`.

## Créditos de sonido

- Voces: [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), voz sintética, licencia Apache 2.0
- Risas: `wahaha` de code4fukui (sound-cc0) y dos de OpenGameArt (del paquete game-sound-effects), CC0 1.0, dominio público
