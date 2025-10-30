localStorage.removeItem("productos");

const contenedor = document.getElementById("contenedor-productos");
const botonAgregar = document.getElementById("agregar");
const inputNombre = document.getElementById("nombre");
const inputPrecio = document.getElementById("precio");
const inputImagen = document.getElementById("imagen");

let productos = [];

//  Cargar productos del JSON o de localStorage
async function cargarProductos() {
  const guardados = localStorage.getItem("productos");
  if (guardados) {
    productos = JSON.parse(guardados);
  } else {
    const response = await fetch("products.json");
    productos = await response.json();
    localStorage.setItem("productos", JSON.stringify(productos));
  }
  mostrarProductos();
}

//  Mostrar productos en pantalla
function mostrarProductos() {
  contenedor.innerHTML = "";
  productos.forEach((producto, index) => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <h3>${producto.nombre}</h3>
      <p>Precio: $${producto.precio}</p>
      <button class="borrar" onclick="eliminarProducto(${index})">Eliminar</button>
    `;
    contenedor.appendChild(div);
  });
}

//  Agregar nuevo producto
botonAgregar.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();
  const precio = parseFloat(inputPrecio.value);
  const imagen = inputImagen.value.trim();

  if (!nombre || !precio || !imagen) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  const nuevo = {
    id: productos.length + 1,
    nombre,
    precio,
    imagen,
  };

  productos.push(nuevo);
  localStorage.setItem("productos", JSON.stringify(productos));
  mostrarProductos();

  inputNombre.value = "";
  inputPrecio.value = "";
  inputImagen.value = "";
});

//  Eliminar producto
function eliminarProducto(index) {
  if (confirm("¿Seguro que deseas eliminar este producto?")) {
    productos.splice(index, 1);
    localStorage.setItem("productos", JSON.stringify(productos));
    mostrarProductos();
  }
}

// Inicializar
cargarProductos();