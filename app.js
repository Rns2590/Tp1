// =======================
// Programa principal
// =======================
//Importamos desde la librería
const { input, close } = require("./lib/nodeImperativo");

// Función principal (sin async: input() ahora es bloqueante)
function main() {

  const nombre = input("¿Cuál es tu nombre? ");
  console.log("Hola", nombre, "¡Bienvenido a NodeImperativo.js!");

  const numero = input("Ingrese su edad: ");
  console.log("Su edad es", numero);

  close(); // cerramos cuando ya no se necesita
}

// Ejecutar el programa
main();
