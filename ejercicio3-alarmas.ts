import * as readline from "readline";

// ==========================================
// CLASE ABSTRACTA ALARMA
// ==========================================
abstract class Alarma {
  abstract sonar(): void;
}

// ==========================================
// CLASE INCENDIO
// ==========================================
class Incendio extends Alarma {
  sonar(): void {
    console.log("\n╔════════════════════════════════════════╗");
    console.log("║        🚨 ALARMA DE INCENDIO 🚨       ║");
    console.log("╚════════════════════════════════════════╝");
    console.log("\n  🔔 BEEP-BEEP BEEP-BEEP BEEP-BEEP");
    console.log("  🔔 BEEP-BEEP BEEP-BEEP BEEP-BEEP\n");
    console.log("  ⚠️  ¡EMERGENCIA! ⚠️");
    console.log("  🔥 Se ha detectado fuego");
    console.log("  🚪 EVACUAR EL EDIFICIO INMEDIATAMENTE");
    console.log("  🏃 Diríjase a la salida de emergencia\n");
    console.log("════════════════════════════════════════\n");
  }
}

// ==========================================
// CLASE RELOJ
// ==========================================
class Reloj extends Alarma {
  sonar(): void {
    console.log("\n╔════════════════════════════════════════╗");
    console.log("║          ⏰ ALARMA DE RELOJ ⏰         ║");
    console.log("╚════════════════════════════════════════╝");
    console.log("\n  🔔 RIIIIING RIIIIING RIIIIING");
    console.log("  🔔 RIIIIING RIIIIING RIIIIING\n");
    console.log("  ☀️  ¡Buenos días!");
    console.log("  ⏰ Es hora de despertar");
    console.log("  🌅 Comienza un nuevo día\n");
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
console.log("║    EJERCICIO 3: PANEL DE ALARMAS      ║");
console.log("╚════════════════════════════════════════╝\n");

console.log("Seleccione el tipo de alarma:");
console.log("1. Alarma de Incendio");
console.log("2. Alarma de Reloj");

rl.question("\nOpción: ", (opcion: string) => {
  let alarma: Alarma;

  switch (opcion) {
    case "1":
      alarma = new Incendio();
      break;
    case "2":
      alarma = new Reloj();
      break;
    default:
      console.log("\n❌ Opción inválida");
      rl.close();
      return;
  }

  alarma.sonar();
  rl.close();
});