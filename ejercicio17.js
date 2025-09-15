/*Elimina del arreglo todos los productos cuyo stock sea igual a 0 usando .filter()*/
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

// Eliminar productos con stock = 0
tienda.productos = tienda.productos.filter(function(prod) {
  return prod.stock > 0
})

console.log(tienda.productos)
