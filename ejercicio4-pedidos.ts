import * as readline from "readline";

// ==========================================
// CLASE ABSTRACTA PEDIDO
// ==========================================
abstract class Pedido {
  abstract preparar(): void;
}

// ==========================================
// CLASE HAMBURGUESA
// ==========================================
class Hamburguesa extends Pedido {
  preparar(): void {
    console.log("\n╔════════════════════════════════════════╗");
    console.log("║    🍔 PREPARANDO HAMBURGUESA 🍔       ║");
    console.log("╚════════════════════════════════════════╝\n");
    
    console.log("  📋 PASOS DE PREPARACIÓN:\n");
    console.log("  1️⃣  Precalentar la plancha a 180°C");
    console.log("  2️⃣  Sazonar la carne molida con sal y pimienta");
    console.log("  3️⃣  Formar la hamburguesa y hacer un hoyo en el centro");
    console.log("  4️⃣  Cocinar la carne por 4 minutos de cada lado");
    console.log("  5️⃣  Agregar una loncha de queso cheddar");
    console.log("  6️⃣  Tostar el pan en la plancha");
    console.log("  7️⃣  Colocar lechuga, tomate y cebolla");
    console.log("  8️⃣  Agregar la carne con queso derretido");
    console.log("  9️⃣  Poner salsa al gusto (ketchup, mostaza, mayonesa)");
    console.log("  🔟 Tapar con la parte superior del pan\n");
    
    console.log("  ✅ ¡Hamburguesa lista para servir!");
    console.log("════════════════════════════════════════\n");
  }
}

// ==========================================
// CLASE PIZZA
// ==========================================
class Pizza extends Pedido {
  preparar(): void {
    console.log("\n╔════════════════════════════════════════╗");
    console.log("║        🍕 PREPARANDO PIZZA 🍕         ║");
    console.log("╚════════════════════════════════════════╝\n");
    
    console.log("  📋 PASOS DE PREPARACIÓN:\n");
    console.log("  1️⃣  Precalentar el horno a 220°C");
    console.log("  2️⃣  Extender la masa sobre superficie enharinada");
    console.log("  3️⃣  Darle forma circular de 30cm de diámetro");
    console.log("  4️⃣  Colocar la masa en la bandeja para pizza");
    console.log("  5️⃣  Esparcir salsa de tomate uniformemente");
    console.log("  6️⃣  Agregar queso mozzarella rallado");
    console.log("  7️⃣  Añadir los ingredientes favoritos (pepperoni, champiñones, etc.)");
    console.log("  8️⃣  Espolvorear orégano y albahaca");
    console.log("  9️⃣  Hornear durante 12-15 minutos");
    console.log("  🔟 Dejar reposar 2 minutos antes de cortar\n");
    
    console.log("  ✅ ¡Pizza lista para servir!");
    console.log("════════════════════════════════════════\n");
  }
}

// ==========================================
// SISTEMA CON READLINE
// ==========================================
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("╔════════════════════════════════════════╗");
console.log("║   EJERCICIO 4: PREPARACIÓN PEDIDOS    ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("Seleccione su pedido:");
console.log("1. Hamburguesa 🍔");
console.log("2. Pizza 🍕");

rl.question("\nOpción: ", (opcion: string) => {
  let pedido: Pedido;

  switch (opcion) {
    case "1":
      pedido = new Hamburguesa();
      break;
    case "2":
      pedido = new Pizza();
      break;
    default:
      console.log("\n❌ Opción inválida");
      rl.close();
      return;
  }

  pedido.preparar();
  rl.close();
});