const LS_MOVIMIENTOS = "movimientosAhorro";

const contenedor = document.getElementById("lista-movimientos");
const totalSpan = document.getElementById("total-saldo");

function obtenerMovimientos() {
    return JSON.parse(localStorage.getItem(LS_MOVIMIENTOS)) || [];
}

// Calcular el saldo total
function calcularSaldo(movs) {
    let saldo = 0;

    movs.forEach(m => {
        if (m.tipo === "ingreso") {
            saldo += m.monto;
        } else {
            saldo -= m.monto;
        }
    });

    return saldo;
}

// Mostrar historial en pantalla
function mostrarHistorial() {
    const movimientos = obtenerMovimientos();

    if (movimientos.length === 0) {
        contenedor.innerHTML = "<p>No hay movimientos registrados.</p>";
        totalSpan.textContent = "$0";
        return;
    }

    let html = `
        <table border="1" cellpadding="10">
            <tr>
                <th>Tipo</th>
                <th>Monto</th>
                <th>Fecha</th>
            </tr>
    `;

    movimientos.forEach(m => {
        html += `
            <tr>
                <td>${m.tipo}</td>
                <td>$${m.monto}</td>
                <td>${m.fecha}</td>
            </tr>
        `;
    });

    html += "</table>";

    contenedor.innerHTML = html;
    totalSpan.textContent = "$" + calcularSaldo(movimientos);
}

mostrarHistorial();
