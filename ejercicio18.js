/*Verifica si un producto tiene la propiedad precioOferta usando hasOwnProperty().*/
let tienda = {
  nombre: "TechStore",
  ubicacion: "popayan",
  productos: [
    { nombre: "Laptop", precio: 3500000, stock: 5 },
    { nombre: "Celular", precio: 1800000, stock: 10, precioOferta: 1500000 },
    { nombre: "Audífonos", precio: 200000, stock: 25 },
    { nombre: "Mouse", precio: 80000, stock: 0 }
  ]
}

// Verificar si los productos tienen la propiedad "precioOferta"
tienda.productos.forEach(function(prod) {
  if (prod.hasOwnProperty("precioOferta")) {
    console.log(prod.nombre + " tiene precio en oferta: " + prod.precioOferta)
  } else {
    console.log(prod.nombre + " no tiene precio en oferta")
  }
})
