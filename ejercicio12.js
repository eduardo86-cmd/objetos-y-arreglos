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


let productosConIVA = tienda.productos.map(producto => {
    return {
        nombre: producto.nombre,
        precioConIVA: producto.precio * 1.19
    };
});

console.log(productosConIVA);
