// =======================
// Menú Principal en Node.js
// =======================

const { input, close, limpiar, pausa } = require("./lib/nodeImperativo");

// Lista de tareas en memoria: un ARREGLO de OBJETOS "tarea".
// Cada tarea es un objeto literal, que usamos como un struct de C
// o un record de Pascal (los "objetos camuflados").
let tareas = [];

// =======================
// ABM de tareas
// =======================

// ALTA: arma el objeto "tarea" y lo guarda al final del arreglo.
// creacion y ultimaEdicion se cargan solas (requisito de la consigna).
function agregarTarea(titulo, descripcion, estado, dificultad, vencimiento) {
  let nueva = {
    titulo: titulo,               // string, obligatorio (máx 100)
    descripcion: descripcion,     // string, opcional (máx 500)
    estado: estado,               // Pendiente | En Curso | Terminada | Cancelada
    creacion: new Date(),         // Date, automática
    ultimaEdicion: new Date(),    // Date, arranca igual que creacion
    vencimiento: vencimiento,     // texto "DD/MM/AAAA" o "" si no tiene
    dificultad: dificultad        // Fácil | Medio | Difícil
  };

  tareas[tareas.length] = nueva;  // lo agrego en la última posición libre
}

// LISTADO: recorre el arreglo e imprime cada tarea.
function listarTareas() {
  console.log("\n=== Mis Tareas ===\n");

  if (tareas.length === 0) {
    console.log("(Todavía no hay tareas cargadas.)");
    return;
  }

  for (let i = 0; i < tareas.length; i++) {
    // notación de puntos para leer los campos del objeto
    console.log("[" + (i + 1) + "] " + tareas[i].titulo + " - " + tareas[i].estado + " (" + tareas[i].dificultad + ")");
  }
}

// =======================
// Entrada de datos para el ALTA
// =======================
function pedirDatosYAgregar() {
  console.log("\n=== Agregar una Tarea ===\n");

  // Título: obligatorio, no puede quedar vacío.
  let titulo = "";
  do {
    titulo = input("Título: ").trim();
    if (titulo === "") {
      console.log("El título es obligatorio.");
    }
  } while (titulo === "");

  // Descripción: opcional.
  let descripcion = input("Descripción (Enter para dejar vacía): ").trim();

  // Estado: por defecto Pendiente.
  let estado = input("Estado [Enter = Pendiente]: ").trim();
  if (estado === "") {
    estado = "Pendiente";
  }

  // Dificultad: por defecto Fácil.
  let dificultad = input("Dificultad [Enter = Fácil]: ").trim();
  if (dificultad === "") {
    dificultad = "Fácil";
  }

  // Vencimiento: opcional (por ahora se guarda como texto).
  let vencimiento = input("Vencimiento DD/MM/AAAA (Enter = sin vencimiento): ").trim();

  agregarTarea(titulo, descripcion, estado, dificultad, vencimiento);
  console.log("\n✅ Tarea agregada. Total: " + tareas.length);
}

// =======================
// Menú
// =======================
function mostrarMenu() {
  console.log("\n¡Hola Olivia!");
  console.log("¿Qué deseas hacer?");
  console.log("[1] Ver Mis Tareas.");
  console.log("[2] Buscar una Tarea.");
  console.log("[3] Agregar una Tarea.");
  console.log("[0] Salir.");
}

// =======================
// Función principal (main)
// =======================
function main() {
  let opcion;

  do {
    limpiar();            // pantalla limpia antes de mostrar el menú
    mostrarMenu();
    opcion = input("> ");

    switch (opcion) {
      case "1":
        limpiar();        // limpio y muestro la pantalla de la opción
        listarTareas();
        pausa();          // espero Enter para que se alcance a leer
        break;

      case "2":
        limpiar();
        console.log("🔍 Buscar una Tarea"); // TODO: buscar por título
        pausa();
        break;

      case "3":
        limpiar();
        pedirDatosYAgregar();
        pausa();
        break;

      case "0":
        limpiar();
        console.log("👋 Saliendo del sistema...");
        break;

      default:
        console.log("Opción inválida. Por favor, ingrese una opción del menú.");
        pausa();
    }

  } while (opcion !== "0");

  close();
}

// Ejecutar el programa
main();
