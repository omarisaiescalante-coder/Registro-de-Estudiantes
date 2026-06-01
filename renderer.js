const btnAgregar = document.getElementById('btnAgregar');
const tablaEstudiantes = document.getElementById('tablaEstudiantes');
const inputNombre = document.getElementById('nombre');
const inputCuenta = document.getElementById('cuenta');
const inputCarrera = document.getElementById('carrera');
const mensajeError = document.getElementById('mensajeError');

let contador = 1;
let filaEditando = null;

btnAgregar.addEventListener('click', function() {
    const nombre = inputNombre.value.trim();
    const cuenta = inputCuenta.value.trim();
    const carrera = inputCarrera.value.trim();

    if (nombre === '' || cuenta === '' || carrera === '') {
        mensajeError.textContent = 'Por favor, complete todos los campos';
        enfocarPrimerCampoVacio();
        return;
    }

    mensajeError.textContent = '';

    if (filaEditando) {
        const celdas = filaEditando.children;
        celdas[1].textContent = nombre;
        celdas[2].textContent = cuenta;
        celdas[3].textContent = carrera;
        filaEditando = null;
        btnAgregar.textContent = 'Agregar';
        limpiarFormulario();
        return;
    }

    const fila = document.createElement('tr');
    fila.innerHTML = `
        <td>${contador}</td>
        <td>${nombre}</td>
        <td>${cuenta}</td>
        <td>${carrera}</td>
        <td>
            ${crearBotonesAccion()}
        </td>
    `;
    tablaEstudiantes.appendChild(fila);
    contador++;

    limpiarFormulario();
});

tablaEstudiantes.addEventListener('click', function(event) {
    const boton = event.target;
    const fila = boton.closest('tr');

    if (boton.classList.contains('btnEditar')) {
        const celdas = fila.children;
        inputNombre.value = celdas[1].textContent;
        inputCuenta.value = celdas[2].textContent;
        inputCarrera.value = celdas[3].textContent;
        filaEditando = fila;
        btnAgregar.textContent = 'Actualizar';
    }

    if (boton.classList.contains('btnEliminar')) {
        const celdaAcciones = fila.children[4];
        celdaAcciones.innerHTML = `
            <span class="textoConfirmacion">\u00bfDesea eliminar este registro?</span>
            <button class="btnConfirmarEliminar">Si</button>
            <button class="btnCancelarEliminar">No</button>
        `;
    }

    if (boton.classList.contains('btnConfirmarEliminar')) {
        fila.remove();
        actualizarNumeros();

        if (filaEditando === fila) {
            filaEditando = null;
            btnAgregar.textContent = 'Agregar';
            limpiarFormulario();
        }
    }

    if (boton.classList.contains('btnCancelarEliminar')) {
        fila.children[4].innerHTML = crearBotonesAccion();
    }
});

function limpiarFormulario() {
    inputNombre.value = '';
    inputCuenta.value = '';
    inputCarrera.value = '';
    mensajeError.textContent = '';
}

function enfocarPrimerCampoVacio() {
    if (inputNombre.value.trim() === '') {
        inputNombre.focus();
        return;
    }

    if (inputCuenta.value.trim() === '') {
        inputCuenta.focus();
        return;
    }

    inputCarrera.focus();
}

function crearBotonesAccion() {
    return `
        <button class="btnEditar">Editar</button>
        <button class="btnEliminar">Eliminar</button>
    `;
}

function actualizarNumeros() {
    const filas = tablaEstudiantes.querySelectorAll('tr');
    contador = 1;

    filas.forEach(function(fila) {
        fila.children[0].textContent = contador;
        contador++;
    });
}
