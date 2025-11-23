function registrarUsuarios(usuarioPrincipal, ...usuariosAdicionales) {
  
console.log("\n                                                   ===== EJERCICIO 1 =====")
  
    // 1. Destructuración del usuario principal
  const { nombre, edad } = usuarioPrincipal;

  // 2. Contar usuarios adicionales
  const cantidadAdicionales = usuariosAdicionales.length;

  // 3. Mostrar mensaje
  console.log(
    `Usuario principal: ${nombre}, Edad: ${edad} — Usuarios adicionales registrados: ${cantidadAdicionales}`
  );
}

// Ejemplo para probar
registrarUsuarios(
  { nombre: "Ana", edad: 28 },
  { nombre: "Carlos", edad: 20 },
  { nombre: "Laura", edad: 25 },
  { nombre: "Miguel", edad: 30 }
);
