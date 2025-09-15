let estudiantes = [
    {nombre:"cristhian", edad:28, notafinal:5},
    {nombre:"carlos", edad:34, notafinal:3},
    {nombre:"sebastian", edad:40, notafinal:4},
    {nombre:"jose", edad:45, notafinal:5},
    {nombre:"diana", edad:25, notafinal:3}
]

// Elegimos un estudiante, por ejemplo el primero
let estudiante = estudiantes[0]

// Obtenemos las claves (keys) y los valores (values)
let claves = Object.keys(estudiante)
let valores = Object.values(estudiante)

console.log("Propiedades:", claves)   // ["nombre", "edad", "notafinal"]
console.log("Valores:", valores)      // ["cristhian", 28, 5]
