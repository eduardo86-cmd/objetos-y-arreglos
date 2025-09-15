/*Usa Object.entries() y .forEach() para imprimir cada propiedad de un producto como:
clave: valor*/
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

let producto = tienda.productos[0]

Object.entries(producto).forEach(([clave, valor]) => {
  console.log(`${clave}: ${valor}`)
})





