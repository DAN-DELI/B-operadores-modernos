console.log(" \n                                                   ===== EJERCICIO 2 =====")

// Arreglo original
const productos = ["teclado", "mouse", "pantalla"];

// Funcion
function agregarProducto(lista, nuevoProducto) {
    const copiaProductos = [...lista];
    copiaProductos.push(nuevoProducto);
    return copiaProductos;
}

// Muestra en la consola
console.log(`Arreglo original: `) 
console.log(productos);

console.log(`Arreglo copia: `)
console.log(agregarProducto(productos, "Audifonos"));
