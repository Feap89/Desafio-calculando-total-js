// Seleccionamos los elementos
const precio = document.querySelector("#precio");
const cantidad = document.querySelector("#cantidad");
const total = document.querySelector("#total");
const btnMas = document.querySelector("#btnMas");
const btnMenos = document.querySelector("#btnMenos");

// Guardamos el precio base
const precioBase = parseInt(precio.innerHTML);

// Inicializamos cantidad
let cant = parseInt(cantidad.innerHTML);

// Función para actualizar el total
function actualizarTotal() {
  total.innerHTML = precioBase * cant;
  cantidad.innerHTML = cant;
}

// Evento botón +
btnMas.onclick = function() {
  cant++;
  actualizarTotal();
}

// Evento botón -
btnMenos.onclick = function() {
  if (cant > 1) {   // evita valores negativos
    cant--;
    actualizarTotal();
  }
}