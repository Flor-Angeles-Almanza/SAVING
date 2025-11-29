// Claves para localStorage
const LS_MOVIMIENTOS = "movimientosAhorro";

// Obtener elementos
const saldoSpan = document.getElementById("saldoActual");
const btnIngresar = document.getElementById("ingresar");
const btnRetirar = document.getElementById("retirar");

// Inicializar movimientos si no existen
if (!localStorage.getItem(LS_MOVIMIENTOS)) {
    localStorage.setItem(LS_MOVIMIENTOS, JSON.stringify([]));
}

// Funcion: obtener movimientos

function obtenerMovimientos() {
    return JSON.parse(localStorage.getItem(LS_MOVIMIENTOS)) || [];
}

// Calcular saldo actual

function calcularSaldo() {
    const movimientos = obtenerMovimientos();
    let saldo = 0;

    movimientos.forEach(m => {
        if (m.tipo === "ingreso") saldo += m.monto;
        else saldo -= m.monto;
    });

    return saldo;
}

// Mostrar saldo en pantalla

function mostrarSaldo() {
    saldoSpan.textContent = calcularSaldo();
}

// Guardar movimiento en LocalStorage

function guardarMovimiento(tipo, monto) {
    const movimientos = obtenerMovimientos();

    movimientos.push({
        tipo: tipo,
        monto: monto,
        fecha: new Date().toLocaleString()
    });

    localStorage.setItem(LS_MOVIMIENTOS, JSON.stringify(movimientos));
}

// Evento: Ingresar dinero

ingresar.addEventListener("click", () => {
    const monto = parseInt(document.getElementById("cantidad-ingreso").value);

    if (!monto || monto <= 0) {
        alert("Ingrese un monto valido.");
        return;
    }

    guardarMovimiento("ingreso", monto);
    mostrarSaldo();
    document.getElementById("cantidad-ingreso").value = "";
});


// Evento: Retirar dinero

btnRetirar.addEventListener("click", () => {
    const monto = parseInt(document.getElementById("cantidad-retiro").value);

    if (!monto || monto <= 0) {
        alert("Ingrese un monto valido.");
        return;
    }

    const saldoActual = calcularSaldo();

    if (monto > saldoActual) {
        alert("No puedes retirar mas de lo que tienes ahorrado.");
        return;
    }

    guardarMovimiento("retiro", monto);
    mostrarSaldo();
    document.getElementById("cantidad-retiro").value = "";
});

mostrarSaldo();
