# Mip (antes Guía PET)

App web de una sola página (`index.html`) que guía la lectura de un PET-CT paso a paso con cronómetro. La hizo Luca para su novia, que es quien la usa en el trabajo (iPhone 18 Pro Max, Safari en español, instalada en la pantalla de inicio).

Publicada con GitHub Pages en https://lucalamorte.github.io/guia-pet/ desde la rama `main`, carpeta raíz.

## Archivos

- `index.html`: toda la app (HTML, CSS y JS en un archivo).
- `mip.webmanifest`, `mip-64.png`, `mip-180.png`, `mip-192.png`, `mip-512.png`: instalación como app e íconos. `mip-link.png`: vista previa al compartir el link. El iPhone guarda los íconos: si cambia el dibujo, cambiar también el nombre del archivo.
- Foxy, el husky (macho; ojo derecho celeste y ojo izquierdo marrón, el que se ve a la derecha), es un SVG animado dentro de `index.html` (`foxy(x)`). La app se llama Mip; el husky, Foxy.
- `sw.js`: abre la app sin internet. Pide la página a la red y, si no hay señal o tarda más de 3 s, usa la última copia. Al cambiar un ícono o la versión de Firebase, subir el número de `V`.
- `pruebas/` (solo en la computadora, no se publica): todos los controles.
- `firestore.rules`: reglas de Firestore (cada usuario solo ve sus datos en `users/{uid}/studies/{id}`).

## Reglas de producto (pedidas explícitamente)

- Es para trabajar en serio, no para aprender: nada de niveles, tutoriales ni textos explicativos.
- Simpleza máxima: las menos palabras posibles; nada que tenga que ser interpretado.
- Sin cajas ni tarjetas: tipografía, aire y líneas finas. Íconos SVG en vez de texto donde se pueda (borrar = tacho, etc.).
- Nada se mueve entre una pantalla y otra según cuánto ocupe el texto: cada elemento tiene su lugar reservado. Un texto más largo se achica, el lugar no cambia. Vale para toda la app.
- Restaurar se puede por separado (un cáncer, un modo) o todo. Siempre pregunta antes, diciendo qué se borra, y después se puede deshacer.
- Todo lo que se toca es un botón claro; las opciones secundarias van en el menú de tres puntos.
- Ninguna pantalla puede tener scroll, ni en vertical ni en horizontal. Si algo no entra, se pagina.
- Cada cambio tiene que sumar y no restar. Ante la duda, no agregar.
- Textos en español rioplatense (vos). Nunca usar el guion largo.

## Cómo funciona

- Inicio: saludo, paciente Simple/Complejo, modos "Con preinforme" (arriba) y "Sin preinforme".
- Lectura: una orden por pantalla, el círculo es el botón para pasar de paso. "Vas a tiempo / Vas X tarde" usa el acumulado: lo que sobra de un paso compensa otros.
- 4 modos editables en "Ajustar pasos": con/sin preinforme × simple/complejo (claves `con0`, `con1`, `sin0`, `sin1` en `petCfg`). De fábrica, complejo = simple × 5/3.
- Tomografía (`tc0`, `tc1`): se elige el tipo de cáncer (`CA`) y vienen marcadas sus regiones (C, N, T, A, P). Un paso con `r` aparece solo si su región está elegida. `SITE` marca en qué pasos se avisa "Frecuente: ...". Lo ajustado por cáncer va en `petCfg.ca`.
- Dibujo de cada paso (`draw`, `ORG`, `ACT`): sale de las palabras del título o del detalle, así que al editar el texto cambia solo. Lila: lo que se mira. Rosa: sitio frecuente de ese cáncer. En pantallas de menos de 770 px de alto no se muestra.
- "Caso raro": lo lleva el paso con `raro`. Cambia las regiones sin cortar el estudio. Si se borra ese paso, pasa al paso común más cercano.
- El contenido médico se cambia solo con fuente y con el visto bueno de ella.
- No hay puntaje: no se premia la velocidad. Se muestran tiempo y objetivo. Paso salteado: menos de 5 s o del 10% de su tiempo.
- "Mis tiempos" (Ajustes): aparece con 10 estudios de ese modo y propone el tiempo que ella alcanza en 3 de cada 4 lecturas. Pregunta antes y se puede deshacer.
- Los porcentajes por paso usan la mediana, para que una interrupción no los deforme.
- Borde de arriba: usar siempre `--top`. Instalada en iPhone, iOS difumina lo que está justo debajo de la hora.
- Borde de abajo: usar siempre `--bot`. Instalada, iOS puede dar una pantalla más baja que la real (873 de 932 en el 15 Pro Max, WebKit 313800) y deja abajo una franja que quizás no se pinta: no poner nada ahí. `fitH` lo detecta (`corta`) y achica `--bot`.
- Avance arriba a la derecha: "7 de 19".
- Estadísticas: un estudio "muy rápido" (3 o más pasos salteados) queda en el historial, pero no suma tiempo a favor ni cuenta como dentro del objetivo.
- Pantalla final: primero el resultado, después los números y Foxy, que lo dice con la cara y en un globo, llamándola por su nombre.
- Siete finales (`SC` textos, `scene` reglas, `foxy` caras): Impecable, A tiempo, Casi a tiempo (hasta 10% de más), Tarde (hasta 50%), Muy tarde, Casi completo (1 o 2 pasos salteados) y Muy rápido (3 o más). Los salteados van antes que el tiempo. Impecable: a tiempo, sin saltear y con 8 de cada 10 pasos dentro de su tiempo; nunca premia apurarse. Con salteados, al tocar el globo se ven todos (`skp`).
- "Vestir a Foxy" (menú, y la percha en un círculo pegado a él en la pantalla final): cabeza, anteojos y cuerpo (`FOX`), y el collar en seis colores lisos o sin collar (`c`; lila de entrada). Argolla y plaquita, siempre de acero. Con las flechas se ven los siete finales con lo puesto. Nada cambia hasta "Guardar"; "Limpiar" saca todo. Se guarda en `CFG.fox`; "Restaurar todo" no lo borra. Edición limitada (`ED`): una cuarta columna con una pieza por tipo que aparece sola en el aniversario (termina el 4 de diciembre), el día que se conocieron (termina el 29 de mayo), Navidad, Reyes, San Valentín, Mundial (con sus fechas), Halloween y Día de la Radiología; fuera de su época no se ve, y un punto en la percha avisa que hay ropa nueva. `EDS` da el mensaje, con su ícono de edición limitada, solo en "Vestir a Foxy", junto a la ropa (nunca en la pantalla final): el saludo va solo el día justo; antes, la fecha y qué es ("4 de diciembre: ..."). Los ojos se ven siempre, también con los lentes de sol. Foxy aparece solo ahí y en la pantalla final.
- Confirmaciones en un popup al centro (`ask`); "Deshacer" abajo (`toast`). Se pregunta solo donde se pierde algo: borrar un estudio o un paso, restaurar, pasar un estudio guardado a Simple o Complejo, cerrar sesión y salir sin guardar. Mover un paso de región, cambiar "Caso raro" y guardar a Foxy van directo.
- Ajustes: pestañas PET y Tomografía; con y sin preinforme van dentro de PET. Un solo renglón de opciones: interruptor "Preinforme" (o "Cánceres") a la izquierda, Simple y Complejo a la derecha. El tiempo total va en el centro de ese renglón. Sin preinforme, su paso se ve desactivado en su lugar. "Agregar paso" es un renglón punteado. Abajo, un solo renglón con lugares fijos: "Mis tiempos", las páginas y "Restaurar" (abre modo o todo); las acciones se ven solo si hacen falta. Los pasos van en una grilla fija (`--rh`): la misma cantidad de lugares, del mismo alto, en todas las páginas y en PET y Tomografía, llenando la pantalla; si un texto no entra, se achica él (`grow`). "Agregar paso" queda siempre abajo, en el mismo lugar.
- Cánceres: 18 frecuentes y "Más", que abre los menos frecuentes (`MORE`).
- Datos en `localStorage`; con login de Google (Firebase Auth + Firestore) se sincronizan. Los ajustes van en el doc `_cfg`, sin campo `t`, para que no aparezca en el historial. Al volver a la app se traen los ajustes de la nube si otro dispositivo los cambió, para no pisarlos con los viejos. Con ropa de Foxy sin guardar, la app no se recarga sola por una versión nueva.
- Invitado: pide nombre. Al loguearse después, el historial local se sube a la cuenta.

## Al publicar un cambio

1. Actualizar `<meta name="pet-version" content="...">` en `index.html` (fecha y hora, `AAAAMMDDhhmmss`). La app compara ese número y se recarga sola en el celular cuando cambia.
   Cambiar solo esa etiqueta: un reemplazo en todo el archivo ya rompió una vez la búsqueda de versión (`verOf`).
2. Correr las pruebas, que cubren 440×956, 430×932 y 390×844, parado y acostado, con las barras del iPhone simuladas:
   - `python pruebas/build.py index.html pruebas` y `node pruebas/sw.test.mjs sw.js`
   - Con el mismo servidor, `http://localhost:8765/auditoria.html` y `await run(430,873)` (también 932×430): `malos` tiene que dar vacío. Compara dónde caen encabezados, páginas y botones en todas las pantallas.
   - `python pruebas/servir.py`, abrir `http://localhost:8765/driver.html` y ejecutar `await both()` en la consola. No tiene que haber líneas FALLA, ERROR ni SE MUEVE.
3. Commit y push a `main`.
