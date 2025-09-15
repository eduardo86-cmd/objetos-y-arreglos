/*Simula un carrito de compras donde puedes agregarProducto(nombre, cantidad) y luego
mostrar el total a pagar*/
let productos = [
  { nombre: "Laptop", precio: 3500000, stock: 5 },
  { nombre: "Celular", precio: 1800000, stock: 10 },
  { nombre: "Audífonos", precio: 200000, stock: 25 },
  { nombre: "Mouse", precio: 80000, stock: 0 }
]

let carrito = []

function agregarProducto(nombre, cantidad) {
  let p = productos.find(x => x.nombre === nombre)
  if (!p) return console.log("Producto no existe")
  if (p.stock < cantidad) return console.log("Stock insuficiente")

  carrito.push({ nombre: p.nombre, cantidad: cantidad, subtotal: p.precio * cantidad })
  p.stock -= cantidad
  console.log("Agregado " + cantidad + " " + nombre)
}

function mostrarTotal() {
  let total = carrito.reduce((acc, item) => acc + item.subtotal, 0)
  console.log("Total a pagar: " + total)
}


