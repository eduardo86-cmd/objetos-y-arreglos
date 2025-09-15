let estudiantes = [
    {nombre:"cristhian", edad:28, notafinal:5},
    {nombre:"carlos", edad:34, notafinal:3},
    {nombre:"sebastian", edad:40, notafinal:4},
    {nombre:"jose", edad:45, notafinal:5},
    {nombre:"diana", edad:25, notafinal:3}
]

let nombres = estudiantes.map(est => est.nombre)

console.log(nombres)

