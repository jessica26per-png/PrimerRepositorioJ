if(a > b){
    console.log(`${a} es mayor que ${b}`);
} else {
    console.log(`${a} es mayor que ${b}`);
}

if (a > b){
    console.log(`${a} es mayor que ${b}`);
} else if (a < b) {
    console.log(`${a} es menor que ${b}`);
} else if (a == b) {
    console.log(`${a} es igual que ${b}`);
}
// Bloque if-else que tetermina si una persona es mayor o menor de edad 
if(edad >= 18){
    console.log("Eres mayor de edad");
} else {
    console.log("Eres menor de edad");
}
let x = 3;

function casos(x){
    switch (x) {
    case 0:
        console.log("caso 0, aquí se detiene el programa");
    break;
    
    case 1:
        console.log("caso 1, aquí se detiene el programa");
    break;
    
    case 2:
        console.log("caso 2, aquí s detiene el programa");
    break;
    
    default:
        console.log("No coincide con ningun caso");
}
}
}