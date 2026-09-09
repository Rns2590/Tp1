// =======================
// Librería NodeImperativo (versión SIN asincronismo)
// =======================
// Antes usábamos readline, que es asíncrono y obligaba a usar
// Promises + async/await. Ahora usamos "prompt-sync": lee de la
// consola de forma BLOQUEANTE, igual que el prompt() del navegador.
// No hay Promises, no hay async, no hay await.

const prompt = require("prompt-sync")({ sigint: true });

// Función auxiliar estilo "scanf":
// muestra la pregunta y DEVUELVE (return) lo que el usuario tipeó.
function input(pregunta) {
  const respuesta = prompt(pregunta);
  // prompt-sync devuelve null si se corta la entrada (Ctrl+D);
  // lo normalizamos a "" para que quien llama siempre reciba un string.
  if (respuesta === null) {
    return "";
  }
  return respuesta;
}

// Se mantiene por compatibilidad con el código que ya la llama.
// Con prompt-sync no hay recursos que liberar, así que no hace nada.
function close() {
  // no-op
}

// Limpia la pantalla de la consola (como el "cls" de Windows o "clear" de Linux).
function limpiar() {
  console.clear();
}

// Muestra un mensaje y espera a que el usuario apriete Enter.
// Sirve para que alcance a leer algo antes de limpiar la pantalla.
function pausa(mensaje) {
  if (mensaje === undefined) {
    mensaje = "\nPresioná Enter para continuar...";
  }
  input(mensaje);
}

// Exportamos solo utilidades, NO el main
module.exports = {
  input,
  close,
  limpiar,
  pausa
};
