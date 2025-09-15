let estudiantes = [
    {nombre:"cristhian ", edad:28,notafinal:5},
    {nombre:"carlos  ", edad:34,notafinal:3},
    {nombre:"sebastian ", edad:40,notafinal:4},
    {nombre:"jose  ", edad:45,notafinal:5},
    {nombre:"diana ", edad:25,notafinal:3}
]
     
    estudiantes.filter(nota => nota.notafinal >= 3.5)  // filtra solo los aprobados
    .forEach(nota => {                     // recorre los aprobados
        console.log("Nombre: "+ nota.nombre +" nota "+ nota.notafinal)
    })
