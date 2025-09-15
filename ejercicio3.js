let estudiantes = [
    {nombre:"cristhian", edad:28, notafinal:5},
    {nombre:"carlos", edad:34, notafinal:3},
    {nombre:"sebastian", edad:40, notafinal:4},
    {nombre:"jose", edad:45, notafinal:5},
    {nombre:"diana", edad:25, notafinal:3}
]

let mejorEstudiante = estudiantes.reduce((acumulado, actual) => {
    // si el acumulado tiene menor nota, reemplázalo por el actual
     if (acumulado.notafinal >= actual.notafinal) {
    return acumulado
} else {
    return actual
}
})

console.log("El mejor estudiante es: " + mejorEstudiante.nombre + 
            " con nota " + mejorEstudiante.notafinal)


           

