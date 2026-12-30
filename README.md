# Ciudad Cubo 2003

Juego 3D de mundo abierto. Sos Tito Ladrillo y hacés encargos para Don Muzzarella en un barrio de cubos.

- **Jugar:** abrí `dist/index.html`. Es un solo archivo y funciona sin internet.
- **Versión original de Nicolás:** `original/barrio-cubo.html`.

## Controles
| Acción | Celular | Computadora |
|---|---|---|
| Moverse | Joystick | WASD o flechas |
| Mirar | Deslizar la pantalla | Arrastrar el mouse |
| Acción (entrar, hablar, subir) | Botón rosa | E |
| Bici / celular / cámara / mapa | Botones | B / F / C / M |

## Código
- `src/world.js`: mapa, locales y objetos
- `src/engine.js`: gráficos 3D, cielo, mar y luces
- `src/entities.js`: personajes, autos y animales
- `src/game.js`: misiones, policía, tránsito, guardado y sonido
- `src/ui.js`: pantalla, controles y minijuegos

Para agregar una misión, sumá una línea a la lista `M` en `src/game.js`.

Compilar: `npm install && npm run build`. Pruebas (requieren Playwright): `node test/reglas.cjs`, `test/partida.cjs` y `test/lugares.cjs`.
