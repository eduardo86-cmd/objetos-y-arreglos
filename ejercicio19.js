/*Crea un arreglo de clientes, y genera con .map() un mensaje de bienvenida para cada
uno*/
let clientes = [
  { nombre: "Ana", correo: "ana@mail.com" },
  { nombre: "Luis", correo: "luis@mail.com" },
  { nombre: "María", correo: "maria@mail.com" }
]

// Generar mensajes de bienvenida
let mensajes = clientes.map(function(cliente) {
  return "Bienvenido/a " + cliente.nombre + " (" + cliente.correo + ") a nuestra tienda."
})

console.log(mensajes)
