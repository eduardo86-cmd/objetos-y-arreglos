let estudiantes = [
    {nombre:"cristhian", edad:28, notafinal:5},
    {nombre:"carlos", edad:34, notafinal:3.5},
    {nombre:"sebastian", edad:40, notafinal:4},
    {nombre:"jose", edad:45, notafinal:2.9},
    {nombre:"diana", edad:25, notafinal:4.5}
]

// 1. Encontrar la peor nota
let peorNota = estudiantes.reduce((min, actual) => {
    return (actual.notafinal < min.notafinal) ? actual : min
})

// 2. Filtrar el arreglo eliminando al estudiante con esa nota
let sinPeor = estudiantes.filter(est => est.notafinal !== peorNota.notafinal)

console.log("Peor estudiante eliminado:", peorNota)
console.log("Nuevo arreglo:", sinPeor)
