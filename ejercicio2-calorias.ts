import * as readline from "readline";

// ==========================================
// CLASE ABSTRACTA EJERCICIO
// ==========================================
abstract class Ejercicio {
  abstract calcularCalorias(minutos: number): number;

  mostrarResultado(minutos: number, deporte: string): void {
    const calorias = this.calcularCalorias(minutos);

    console.log("\n╔════════════════════════════════════════╗");
    console.log("║       MONITOR DE CALORÍAS             ║");
    console.log("╚════════════════════════════════════════╝");
    console.log(`  Deporte: ${deporte}`);
    console.log(`  Tiempo entrenado: ${minutos} minutos`);
    console.log("  ────────────────────────────────────");
    console.log(`  🔥 CALORÍAS QUEMADAS: ${calorias.toFixed(0)} cal`);
    console.log("════════════════════════════════════════\n");
  }
}

// ==========================================
// CLASE CORRER
// ==========================================
class Correr extends Ejercicio {
  calcularCalorias(minutos: number): number {
    return minutos * 10; // 10 calorías por minuto
  }
}

// ==========================================
// CLASE YOGA
// ==========================================
class Yoga extends Ejercicio {
  calcularCalorias(minutos: number): number {
    return minutos * 4; // 4 calorías por minuto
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
console.log("║   EJERCICIO 2: MONITOR DE CALORÍAS    ║");
console.log("╚════════════════════════════════════════╝\n");

rl.question("Ingrese cuántos minutos entrenó: ", (minutosStr: string) => {
  const minutos = parseInt(minutosStr);

  if (isNaN(minutos) || minutos <= 0) {
    console.log("\n❌ Error: Ingrese una cantidad válida de minutos");
    rl.close();
    return;
  }

  console.log("\nSeleccione el deporte:");
  console.log("1. Correr (10 calorías/minuto)");
  console.log("2. Yoga (4 calorías/minuto)");

  rl.question("\nOpción: ", (opcion: string) => {
    let ejercicio: Ejercicio;
    let deporte: string;

    switch (opcion) {
      case "1":
        ejercicio = new Correr();
        deporte = "Correr";
        break;
      case "2":
        ejercicio = new Yoga();
        deporte = "Yoga";
        break;
      default:
        console.log("\n❌ Opción inválida");
        rl.close();
        return;
    }

    ejercicio.mostrarResultado(minutos, deporte);
    rl.close();
  });
});