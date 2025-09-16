// Lista de imágenes
const imagenes = [
   "Sierra/el Alcatraz.jpg",
   "Sierra/el Festejo.jpg",
   "Sierra/el Tondero.jpg",
   "Sierra/el Vals Criollo.jpg",
   "Sierra/la Danza del Camaron",
   "Sierra/Lando",
   "Sierra/Marinera.jpg",
   "Sierra/Zamacueca.jpg",
   "Sierra/el Tondero.jpg"
];

let indice = 0;
const img = document.getElementById("imagen");

function mostrarSiguienteFoto() {
  // Cambiar la imagen con opacidad
  img.style.opacity = 0;

  setTimeout(() => {
    img.src = imagenes[indice];
    img.style.opacity = 1;

    indice = (indice + 1) % imagenes.length; // volver al inicio al final
  }, 500);
}

// Mostrar la primera imagen al cargar
mostrarSiguienteFoto();

// Cambiar imagen cada 3 segundos
setInterval(mostrarSiguienteFoto, 3000);
