/*crea la funcion venderProducto(nombre, cantidad) que actualiza el stock del producto si
hay suficiente, o da un mensaje de error.*/

let tienda = {
  nombre: "TechStore",
  ubicacion: "popayan",
  productos: [
    { nombre: "Laptop", precio: 3500000, stock: 5 },
    { nombre: "Celular", precio: 1800000, stock: 10 },
    { nombre: "Audífonos", precio: 200000, stock: 25 },
    { nombre: "Mouse", precio: 80000, stock: 0 }
  ]
}

function venderProducto(nombre, cantidad) {
  let productoBuscado = tienda.productos.find(prod => prod.nombre === nombre)

  if (!productoBuscado) {
    console.log("Producto no encontrado")
  } else if (productoBuscado.stock < cantidad) {
    console.log(` Stock insuficiente de "${nombre}". Disponible: ${productoBuscado.stock}`)
  } else {
    productoBuscado.stock -= cantidad
    console.log(`Venta realizada de ${cantidad} ${nombre}(s). Stock restante: ${productoBuscado.stock}`)
  }
}

