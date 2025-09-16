// Lista de imágenes
const imagenes = [
   "Selva/el Alcatraz.jpg",
   "Selva/el Festejo.jpg",
   "Selva/el Tondero.jpg",
   "Selva/el Vals Criollo.jpg",
   "Selva/la Danza del Camaron",
   "Selva/Lando",
   "Selva/Marinera.jpg",
   "Selva/Zamacueca.jpg",
   "Selva/el Tondero.jpg"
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
