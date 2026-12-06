# Carta digital · El Pingüino de Palermo

Carta online del bodegón El Pingüino de Palermo (Jorge L. Borges 2195, Palermo, Buenos Aires). Se abre desde el QR de las mesas.

- 7 idiomas: español, inglés, portugués, francés, italiano, alemán y ruso.
- Destacados según la hora: desayunos y meriendas, o sugerencias del chef.
- Buscador, fotos de platos y "Mi pedido" para mostrarle al mozo.

## Cómo verla en local

Es un sitio estático: abrí `index.html` en el navegador o serví la carpeta:

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## Cómo cambiar un precio

Editá `data/carta.js`, buscá el plato y cambiá el número (sin puntos ni signo `$`). Hacé commit y push: el sitio se actualiza solo.

## Cómo agregar una foto

1. Guardá la foto recortada en `fotos/` como `.webp`.
2. En `data/carta.js`, agregá la ruta como 6.º elemento del plato: `[..., 'fotos/nombre.webp']`.

Más detalle técnico y tareas pendientes en [`CLAUDE.md`](CLAUDE.md).
