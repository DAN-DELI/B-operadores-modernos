console.log(" \n                                                   ===== EJERCICIO 4 =====")


function actualizarNotas(estudiante, ...nuevasNotas) {
    const {nombre, notas} = estudiante

    const nuevo = [...notas, ...nuevasNotas]

    return {
        nombre, "notas" : nuevo
    }
}


const estudiante = {
    nombre: "Laura",
    notas: [4.0, 3.8]
};

let nuevo = actualizarNotas(estudiante, 2.5, 3.5, 5.0, 2.2)
console.log(estudiante);
console.log(actualizarNotas(nuevo));