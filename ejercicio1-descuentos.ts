import * as readline from "readline";

// ==========================================
// CLASE ABSTRACTA PRODUCTO
// ==========================================
abstract class Producto {
  abstract aplicarDescuento(precio: number): number;

  mostrarPrecioFinal(precio: number, categoria: string): void {
    const precioFinal = this.aplicarDescuento(precio);
    const descuento = precio - precioFinal;
    const porcentaje = ((descuento / precio) * 100).toFixed(0);

    console.log("\n╔════════════════════════════════════════╗");
    console.log("║     CALCULADORA DE DESCUENTOS         ║");
    console.log("╚════════════════════════════════════════╝");
    console.log(`  Categoría: ${categoria}`);
    console.log(`  Precio original: $${precio.toFixed(2)}`);
    console.log(`  Descuento (${porcentaje}%): -$${descuento.toFixed(2)}`);
    console.log("  ────────────────────────────────────");
    console.log(`  💰 TOTAL A PAGAR: $${precioFinal.toFixed(2)}`);
    console.log("════════════════════════════════════════\n");
  }
}

// ==========================================
// CLASE ROPA
// ==========================================
class Ropa extends Producto {
  aplicarDescuento(precio: number): number {
    return precio * 0.80; // 20% de descuento
  }
}

// ==========================================
// CLASE ELECTRONICA
// ==========================================
class Electronica extends Producto {
  aplicarDescuento(precio: number): number {
    return precio * 0.90; // 10% de descuento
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
console.log("║  EJERCICIO 1: CALCULADORA DESCUENTOS  ║");
console.log("╚════════════════════════════════════════╝\n");

rl.question("Ingrese el precio del producto: $", (precioStr: string) => {
  const precio = parseFloat(precioStr);

  if (isNaN(precio) || precio <= 0) {
    console.log("\n❌ Error: Ingrese un precio válido");
    rl.close();
    return;
  }

  console.log("\nSeleccione la categoría:");
  console.log("1. Ropa (20% de descuento)");
  console.log("2. Electrónica (10% de descuento)");

  rl.question("\nOpción: ", (opcion: string) => {
    let producto: Producto;
    let categoria: string;

    switch (opcion) {
      case "1":
        producto = new Ropa();
        categoria = "Ropa";
        break;
      case "2":
        producto = new Electronica();
        categoria = "Electrónica";
        break;
      default:
        console.log("\n❌ Opción inválida");
        rl.close();
        return;
    }

    producto.mostrarPrecioFinal(precio, categoria);
    rl.close();
  });
});