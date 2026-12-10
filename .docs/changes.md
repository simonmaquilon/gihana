# Cambios

Los cambios solicitados que ya se cerraron: entregados o descartados. Lo que aún no se entrega vive en su entrada de [backlog.md](backlog.md), los defectos de lo ya entregado en [bugs.md](bugs.md) y las vulnerabilidades en [security.md](security.md). Al registrar el primer cambio, elimina la fila `TODO`. Una tabla sin filas conserva su encabezado y delimitador.

- Una fila por cada cambio normal o de riesgo que el usuario solicitó y por cada entrada que sale de [backlog.md](backlog.md), escrita al cerrarlo; nunca por un cambio trivial que no estuvo pendiente, por la entrega de solo una parte sin identificador propio de una entrada ni por un cambio cuya entrega ya registra completa una entrada `BUG-…` o `VULN-…`.
- Identificador estable con el prefijo de tipo y la secuencia de [backlog.md](backlog.md), como `FEAT-0001`, nunca reutilizado; el cambio que estuvo pendiente conserva el de su entrada.
- Fechas `YYYY-MM-DD`. Sin secretos, datos personales ni detalles explotables: enlaza un registro privado si hace falta.
- «Cambio» dice en una frase qué se pidió. La evidencia contiene solo una frase de lo entregado y la ruta del test o la comprobación que lo prueba; la de un cambio descartado, una frase con el motivo.
- El commit que entrega un cambio cita su identificador en el mensaje, así que la fila no guarda commits.
- El detalle de la solicitud, las medidas y el diagnóstico van en el commit, el test o un registro privado enlazado, nunca en la fila.

Estados: `entregado` (sus criterios de aceptación se verificaron) y `descartado` (se retiró de lo pendiente sin entregarlo). Entregado: la fecha de la entrega, o `sin entrega` si se descartó.

| ID | Solicitado | Componente | Cambio | Estado | Entregado | Evidencia |
| --- | --- | --- | --- | --- | --- | --- |
| FEAT-0001 | 2026-12-06 | practica | Que los ejercicios cambien en cada intento en lugar de repetirse iguales. | entregado | 2026-12-06 | Cada intento sortea 20 preguntas de un banco ampliado; comprobación en ejecución de `practica/picker.js` con Node y recorrido en el navegador de `practica/index.html`. |
| FEAT-0002 | 2026-12-06 | practica | Un selector para cambiar al tema de inglés, con la misma dinámica que el de español. | entregado | 2026-12-06 | Selector Español / English en la pantalla inicial y tema de inglés sobre los sonidos «oo»; comprobación en ejecución de `practica/english.js` con Node y recorrido en el navegador de `practica/index.html`. |
| FEAT-0003 | 2026-12-06 | practica | Que el dibujo sea más grande cuando la pregunta pide escribir lo que muestra. | entregado | 2026-12-06 | El dibujo de las preguntas de deletrear se muestra a 64 px; comprobación del tamaño calculado en el navegador sobre `practica/index.html`. |
| FEAT-0004 | 2026-12-08 | practica | Un tema de Matemáticas con la misma dinámica, para el examen de las lecciones 17 a 19. | entregado | 2026-12-08 | Tema Matemáticas con 20 preguntas sorteadas por intento (9 de figuras planas, 6 de recolección de datos y 5 de representación de datos); comprobación en ejecución de `practica/math.js` con Node (500 rondas) y recorrido en el navegador de `practica/index.html`. |
| FEAT-0005 | 2026-12-08 | practica | Usar la voz de Gemini, sin Live, para el audio del tema de Matemáticas. | entregado | 2026-12-08 | El 🔊 de Matemáticas reproduce audios pregenerados con Gemini para los 59 textos fijos y conserva la voz del navegador para el resto; `node .scripts/generate-audio.mjs --dry-run` y recorrido en el navegador de `practica/index.html`. |
| FEAT-0006 | 2026-12-09 | practica | Un tema de Ciencias con la misma dinámica, sobre la Lección 14 «Fases de la Luna» del libro de 2.º grado, con audio pregenerado como en Matemáticas. | entregado | 2026-12-09 | Tema Ciencias con 20 preguntas sorteadas por intento (15 de las fases de la Luna y 5 de la Luna y las personas), 4 dibujos de las fases y 45 textos fijos con audio; comprobación en ejecución de `practica/science.js` con Node (500 rondas) y `node .scripts/generate-audio.mjs --dry-run`. |
