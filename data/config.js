// Flags de funcionalidades — El Pingüino de Palermo
// Cada mejora nueva entra con su flag en false. Nada se prende sin el OK de Waldo.
//
// Para forzar una flag en producción sin que la vean los clientes, agregá al final de la URL:
//   #flags-fotos
//   #flags-fotosCarrusel
//   #flags-fotos,fotosCarrusel      (varias juntas)
//   #flags-logoNuevo
// Con una flag apagada no queda rastro en la interfaz (ni botones, ni espacios, ni textos).
window.FLAGS = {
  fotos: false,         // switch "Con fotos/Sin fotos" y fotos en la lista
  fotosCarrusel: false, // área de foto en las tarjetas del carrusel
  carrusel: true,       // sección de destacados según la hora
  buscador: true,       // campo de búsqueda
  pedido: true,         // "Mi pedido" y pantalla del mozo
  logoNuevo: false,     // logo nuevo (pedir archivo a Waldo antes de activar)
};
(function () {
  var m = location.hash.match(/^#flags-(.+)/);
  if (!m) return;
  m[1].split(',').forEach(function (k) {
    if (k in window.FLAGS) window.FLAGS[k] = true;
  });
}());
