/*Usa Object.assign() para duplicar el objeto tienda, cambia el nombre y demuestra que
son objetos independientes.*/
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

// Duplicar el objeto con Object.assign()
let tiendaCopia = Object.assign({}, tienda)

// Cambiar el nombre en la copia
tiendaCopia.nombre = "MegaStore"

// Mostrar resultados
console.log("Tienda original:", tienda.nombre)
console.log("Tienda copia:", tiendaCopia.nombre)
