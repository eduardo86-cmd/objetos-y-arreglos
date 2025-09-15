let estudiantes = [
    {nombre: "Cristian Urrutia", edad:30,  notaFinal: 3.5},
    {nombre: "Carlos Meneses", edad:32,  notaFinal: 3},
    {nombre: "Sebastian Puyo", edad:30,  notaFinal: 3.7},
    {nombre: "Jose Ortega", edad:40,  notaFinal: 4.5},
    {nombre: "Edwin Meneses", edad:29,  notaFinal: 2.8}
];


estudiantes.forEach(est => {
    est.estado = est.notaFinal >= 3 ? "Aprobado" : "Reprobado";
});

console.log(estudiantes);