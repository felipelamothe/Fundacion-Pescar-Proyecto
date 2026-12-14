
let altura = 7;
let esValido = true;

// Validar altura
if (altura < 3 || altura > 20) {
    esValido = false;
    console.log("Error: la altura debe estar entre 3 y 20.");
}

// Dibujar arbolito
if (esValido === true) {

    // Copa del arbol
    for (let fila = 1; fila <= altura; fila++) {

        let linea = "";

        // Agregar espacios
        for (let espacio = 1; espacio <= altura - fila; espacio++) {
            linea = linea + " ";
        }

        // Agregar hojas y adornos
        for (let columna = 1; columna <= (fila * 2) - 1; columna++) {

            if (columna === 1 || columna === (fila * 2) - 1) {
                linea = linea + "*";
            } else if (columna % 2 === 0) {
                linea = linea + "@";
            } else {
                linea = linea + "*";
            }
        }

        console.log(linea);
    }

    // Tronco
    let tronco = "";

    for (let espacio = 1; espacio <= altura - 2; espacio++) {
        tronco = tronco + " ";
    }

    tronco = tronco + "|||";

    console.log(tronco);
}
