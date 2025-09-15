/*Calcula con .reduce() cuántas unidades hay en total en stock de todos los productos.*/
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

// Calcular total de unidades en stock
let totalStock = tienda.productos.reduce(function(acum, prod) {
  return acum + prod.stock
}, 0)

console.log("Stock total en tienda: " + totalStock)
