let x1 = parseInt(prompt("Ingrese x1"));
let y1 = parseInt(prompt("Ingrese y1"));
let x2 = parseInt(prompt("Ingrese x2"));
let y2 = parseInt(prompt("Ingrese y2"));

disEntre = Math.sqrt((x2-x1)**2 + (y2-y1)**2);
sumaDisOrigen = Math.sqrt(x1**2 + y1**2) + Math.sqrt(x2**2 + y2**2);

console.log("Distancia entre ambos puntos: "+disEntre);
console.log("Suma de distancias de ambos al punto de origen: "+sumaDisOrigen)