# CLAUDE.md — Carta digital de El Pingüino de Palermo

Leé este archivo entero antes de tocar nada. Tiene el contexto del proyecto, cómo está armado, qué hay que hacer para salir a producción (MVP) y qué queda para después.

## Contexto

- **Negocio:** El Pingüino de Palermo, bodegón porteño (parrilla, cafetería y cervecería). Dirección: **Jorge L. Borges 2195, Palermo, CABA**. El dueño es el papá de Waldo; Waldo trabaja en el turno tarde.
- **Producto:** carta digital que se abre desde un **QR en las mesas**. Tiene que ser multiidioma, con precios actualizables y fotos.
- **Público:** muchos turistas. Idiomas: español, inglés, portugués, francés, italiano, alemán y ruso.
- **Dueño del repo:** Waldo (GitHub `Waldo2103`). Es desarrollador senior; respondele directo y explicá el código.
- **Idioma del proyecto:** todo en castellano rioplatense (comentarios, commits, textos para el usuario). Cuando uses un término en inglés, aclaralo en español entre paréntesis.

## Estructura

```
index.html          Página completa: HTML + CSS + JS, sin frameworks y sin paso de build (build step)
data/config.js      Flags de funcionalidades (a crear, ver "Flags de funcionalidades")
data/carta.js       TODOS los datos: platos, precios, traducciones, destacados. Es lo único que se toca para cambiar precios
fotos/              Fotos de platos (.webp, recortadas con fondo transparente)
docs/               Carta impresa corregida (.docx) y material de referencia. NO se publica (ver .gitignore / config de deploy)
```

Es un sitio **estático**: se sirve tal cual. No agregues frameworks, bundlers ni dependencias sin preguntarle a Waldo.

## Formato de `data/carta.js`

```js
window.CARTA = [ { id, ic, es, tr, items:[...], cols?, opts? }, ... ]   // secciones
// Plato:     [nombre_es, 'en|pt|fr|it|de|ru' o '', precio | [precio1, precio2], desc_es, 'desc en|pt|fr|it|de|ru', 'fotos/archivo.webp']
// Subtítulo: ['#', titulo_es, 'en|pt|fr|it|de|ru']
// desc_es puede ser '@clave' (texto compartido en window.SHARED) o '%ing1,ing2' (lista de ingredientes de pizza, se traduce con window.ING)
window.SHARED = {...}   // descripciones repetidas
window.ING = {...}      // ingredientes de pizzas
window.FEAT = { desayunos:{...}, sugerencias:{...} }   // carrusel de destacados
```

- Las traducciones van separadas por `|` en este orden: **en, pt, fr, it, de, ru** (el español es el campo anterior).
- `cols` = encabezados de columnas para platos con dos precios (pastas, pizzas).
- `opts` = opciones para el pedido: pastas (Ravioles, Ñoquis, Tallarines → precio 1; Sorrentinos → precio 2) y pizzas (Chica, Grande).
- Si un nombre es marca o nombre propio (Stella Artois, Caprese), la traducción queda `''` y se muestra solo el nombre.
- **Precios:** son pesos argentinos (ARS), enteros. Hay 271 precios en la carta + 12 en destacados. **Nunca cambies un precio sin que Waldo lo pida.**

## Funcionalidades (ya hechas, no romperlas)

1. **Diseño:** estilo de las pizarras fileteadas del frente del local: pizarra negra, letras crema y doradas, marco celeste con línea blanca, cintas celeste y blanca. Fondo de la página **blanco**. Fuentes de Google: Rye (títulos), Lobster (cursivas), Oswald (platos), Source Sans 3 (textos). Cartel SVG del pingüino con chopp arriba.
2. **Idiomas:** selector con **banderas SVG** (no emojis, porque en Windows no se ven): Argentina = español, **EE. UU. = inglés**, **Brasil = portugués**, Francia, Italia, Alemania, Rusia. Detecta el idioma del celular y lo recuerda (localStorage).
3. **El nombre del plato se muestra siempre en español** (para que el mozo lo reconozca) y debajo, la traducción en celeste.
4. **Interruptor "Con fotos / Sin fotos"** para la lista. Sin foto muestra "Foto próximamente". **En el MVP va apagado por flag** (ver abajo).
5. **Carrusel de destacados arriba**, según la hora de **Buenos Aires** (`America/Argentina/Buenos_Aires`), no la del celular:
   - **6:30–11:30 y 16:00–19:30** → "Desayunos y meriendas".
   - El resto del día → "Sugerencias del chef".
   - **Al cliente NO se le muestran los horarios**: solo deciden qué aparece arriba; se puede pedir cualquier cosa a cualquier hora.
   - El carrusel **siempre muestra foto** (no depende del interruptor).
   - Para probar: `#ver-desayunos` o `#ver-sugerencias` al final de la URL.
6. **Buscador:** busca en los 7 idiomas, en descripciones, subtítulos y encabezados de columnas (ej. "ravioles" trae las pastas). Ignora tildes.
7. **Mi pedido:** el cliente toca **+** y arma el pedido; barra fija abajo con cantidad y total.
   - Aclaraciones: **16 opciones predefinidas** que el cliente ve en su idioma y **el mozo ve en español** (sin sal, celíaco, carne a punto, etc.). Hay un campo de texto libre que **no se traduce**: el mozo lo ve marcado como "Escrito por el cliente (en alemán)".
   - **"Mostrar al mozo"** abre una pantalla blanca, letra grande, **siempre en español**, con flecha ← arriba a la izquierda fija.
   - **No hay campo de mesa** (Waldo lo pidió así).
   - Se guarda en el celular y se borra solo a las 6 horas. No se envía a ningún lado.

## Flags de funcionalidades (feature flags) — REGLA OBLIGATORIA

Se sale a producción con un MVP y después se pule. Por eso **toda funcionalidad o mejora tiene que poder apagarse con una flag (bandera de configuración)**, y en producción queda **apagada por defecto** hasta que Waldo diga que está lista.

- Crear `data/config.js` con un objeto único, por ejemplo:
  ```js
  window.FLAGS = {
    fotos: false,        // switch "Con fotos/Sin fotos" y fotos en la lista
    fotosCarrusel: false,// área de foto en las tarjetas del carrusel
    carrusel: true,      // destacados según la hora
    buscador: true,      // buscador (funciona, pero hay que mejorarlo)
    pedido: true,        // "Mi pedido" y pantalla del mozo
    logoNuevo: false,    // logo nuevo de entrada (ver abajo)
  };
  ```
- Que se pueda **forzar una flag por URL para probar en producción sin mostrársela a los clientes**, por ejemplo `#flags-fotos` (respetando que el hash sea un nombre simple). Documentá cómo.
- **Cada mejora nueva que se agregue de acá en adelante entra con su flag en `false`.** Nada se prende en producción sin el OK de Waldo.
- Con una flag apagada **no tiene que quedar rastro en la interfaz**: ni botones, ni espacios vacíos, ni textos tipo "Foto próximamente".

### Estado de cada flag para el MVP

1. **Fotos → APAGADO.** Se sale **sin fotos** porque Waldo todavía tiene que mejorarlas visualmente.
   - Sacar el switch "Con fotos / Sin fotos".
   - La lista se muestra solo en modo texto.
   - El carrusel se muestra **sin el área de foto**: tarjetas solo con nombre, traducción, descripción, precio y el botón +. Tienen que verse bien igual, no como si faltara algo.
   - El código y la foto del mini bife quedan, pero no se ven.
2. **Buscador → PRENDIDO, pero hay que mejorarlo.** Funciona, pero es básico. Mejoras posibles, cada una con su flag: tolerancia a errores de tipeo, sinónimos ("bife" → carnes, "steak", "beer"), resaltar el texto encontrado, saltar a la sección, mostrar "no encontramos X, probá con Y". Proponele a Waldo cuáles hacer antes de tocarlo.
3. **Logo de entrada → hay que usar uno mejor.** El cartel SVG actual del pingüino con chopp es provisorio y se dibujó a mano. El logo real del local está pintado en las vidrieras: pingüino con chopp, cintas celeste y blanca, "EL PINGÜINO DE PALERMO" y fileteado dorado. **Pedile a Waldo el archivo del logo** (vectorial si existe, o una foto buena para vectorizar). No inventes ni copies otro logo. Mientras tanto queda el provisorio, y el nuevo entra con `logoNuevo: false` hasta que Waldo lo apruebe.
4. **Carrusel y Mi pedido → PRENDIDOS.**

## Tareas para salir a producción (MVP)

Hacelas en este orden y confirmá con Waldo antes de cualquier cosa irreversible.

0. **Flags:** implementar `data/config.js` y dejar el estado del MVP como dice la sección anterior. Probarlo antes del deploy.
1. **Repo:** crear `Waldo2103/pinguino-carta` (preguntá si público o privado), primer commit con todo menos `docs/` si así se decide.
2. **Bajar la invitación de cumpleaños** que tienen publicada:
   - Preguntale a Waldo **dónde está** (Vercel, Netlify, GitHub Pages, etc.) y **si tiene dominio**.
   - **No borres nada sin que lo confirme explícitamente.** Preferí despublicar o archivar antes que borrar, y avisale qué hiciste.
3. **Deploy:** idealmente en el mismo servicio donde estaba la invitación. Si no hay preferencia: Cloudflare Pages, Netlify o Vercel (gratis, HTTPS, deploy automático con cada push). Sitio estático, sin comando de build, carpeta raíz `/`. Excluir `docs/` del deploy.
4. **Dominio:** propuesta `elpinguinodepalermo.com.ar` (NIC Argentina). **El QR tiene que apuntar al dominio propio**, no a la URL del hosting, para no reimprimir nunca. Si el dominio todavía no está, avisá y generá el QR igual con la URL que corresponda, marcándolo como provisorio.
5. **QR:** generar SVG y PNG de alta resolución (mínimo 2000 px), con el pingüino en el centro y corrección de errores alta (nivel H). Texto: "Escaneá para ver la carta · Scan for the menu · Escaneie para ver o cardápio". Guardar en `qr/` (fuera del deploy o dentro, como prefiera Waldo).
6. **Terminación:** favicon, `<meta>` de descripción, Open Graph (título, descripción e imagen para la vista previa en WhatsApp), `lang` correcto, `theme-color`. Probar en móvil (390 px de ancho) y con 4G lento.
7. **Analytics (métricas) sin cookies:** Cloudflare Web Analytics o similar. Pedile el visto bueno a Waldo.
8. **Pruebas:** Playwright está bien (Waldo es QA). Como mínimo: carga sin errores de consola, cambio de idioma, buscador ("ravioles" > 0 resultados), agregar al pedido y ver la pantalla del mozo, los dos modos del carrusel con el hash, y **cada flag prendida y apagada** (con fotos apagadas no puede aparecer ni el switch ni "Foto próximamente").

## Datos pendientes de confirmar (preguntarle a Waldo)

- **Vagabondo:** el precio $ 19.000 es una suposición (el primer dígito estaba tapado en la foto).
- **"Licuados de frutas de estación con tostado":** no está cargado porque falta el precio.
- Combos de café: los cartelitos de mesa incluyen juguito de naranja y la carta no; unificar.
- Cómo se escriben "Sugestiones" (¿"Suggestione"?) y "Escorihuela Rosaura".
- Dirección y "Abierto todo el año": tomados de las fotos de la fachada.

## Fotos

- Formato: `.webp`, ancho ~1400 px, plato **recortado con fondo transparente, sin retocar colores** (a Waldo no le gustó el fondo de madera compuesto; quiere solo el recorte).
- Para asignarla: agregar la ruta como 6.º elemento del plato en `data/carta.js` (si no tiene descripción, completar con `''`, `''`).
- Prioridad: los **12 platos del carrusel** (7 desayunos + 5 sugerencias), porque ahí siempre se muestra foto.
- Ya cargada: `fotos/mini_bife_de_chorizo.webp`.

## Después del MVP (no hacer ahora)

- **Precios unificados:** web, carta impresa y software de mesas de la PC con la misma fuente. Waldo tiene que hablar con el proveedor del sistema de mesas. Idea: un script que lea el export del sistema (CSV/API) y genere `data/carta.js` y el PDF para imprimir. Mientras tanto, una opción simple para el dueño es una planilla de Google que la web lea.
- Traducción del texto libre del pedido (DeepL o Google Translate API).
- Hebreo (con RTL), íconos de vegetariano, sin TACC y picante (confirmados con la cocina), precio aproximado en USD, botón de reseña en Google, medios de pago, WhatsApp para reservas/delivery.

## Reglas

- No inventes precios, platos ni datos del local. Si falta algo, preguntá.
- No metas reseñas, fotos de stock ni fotos generadas: solo fotos reales de los platos.
- Mantené la página liviana (sin frameworks) y accesible (botones ≥ 44 px, `aria-label` en íconos).
- Los textos que vienen de datos van escapados (`esc()`), nunca como HTML.
