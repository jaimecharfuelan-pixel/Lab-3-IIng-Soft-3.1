function validarSoloLetras(campo, errorElement, mensaje) {
    const soloLetrasRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!soloLetrasRegex.test(campo.value.trim())) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarSeleccion(campo, errorElement, mensaje) {
    if (campo.value.trim() === '' || campo.selectedIndex === 0) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}


function validarCampoObligatorio(campo, errorElement, mensaje) {
    if (campo.value.trim() === '') {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarLongitud(campo, errorElement, min, max, mensaje) {
    if (campo.value.length < min || campo.value.length > max) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarCorreo(campo, errorElement,mensaje) {
    const correoRegex = /^[a-zA-Z0-9._%+-]+@unicauca\.edu\.co$/;
    if (!correoRegex.test(campo.value)) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarGenero(genero, errorElement, mensaje) {
    let seleccionado = false;
    for (let i = 0; i < genero.length; i++) {
        if (genero[i].checked) {
            seleccionado = true;
            break;
        }
    }

    if (!seleccionado) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function mostrarMensajeExito() {
    Toastify({
        text: "✅ ¡Registro exitoso!",
        duration: 3000,            // Duración: 3 segundos
        gravity: "top",             // Posición: arriba
        position: "right",          // Alineación: derecha
        style: {
            background: "rgba(0, 128, 0, 0.8)",  // Verde con transparencia
            color: "#fff",                      // Texto blanco
            borderRadius: "12px",               // Esquinas redondeadas
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", // Sombra ligera
            padding: "12px 20px"               // Más relleno
        },
        stopOnFocus: true, // No desaparecer al pasar el mouse
    }).showToast();
}
function validarFormularioMedico() {
    const inputNombresMedico = document.getElementById('nombresMedico');
    const inputApellidosMedico = document.getElementById('apellidosMedico');
    const inputEdadMedico = document.getElementById('edadMedico');
    const inputEspecialidadMedico = document.getElementById('especialidadMedico');
    const inputInicioAtencionMedico = document.getElementById('inicioAtencionMedico');
    const inputFinAtencionMedico = document.getElementById('finAtencionMedico');
    const inputAniosDeExperienciaMedico = document.getElementById('aniosDeExperienciaMedico');
    const inputBibliografiaMedico = document.getElementById('bibliografiaMedico');

    const labelErrorNombresMedico = document.getElementById('errorNombresMedico');
    const labelErrorApellidosMedico = document.getElementById('errorApellidosMedico');
    const labelErrorEdadMedico = document.getElementById('errorEdadMedico');
    const labelErrorEspecialidadMedico = document.getElementById('errorEspecialidadMedico');
    const labelErrorInicioAtencionMedico = document.getElementById('errorInicioAtencionMedico');
    const labelErrorFinAtencionMedico = document.getElementById('errorFinAtencionMedico');
    const labelErrorAniosDeExperienciaMedico = document.getElementById('errorAniosDeExperienciaMedico');
    const labelErrorBibliografiaMedico = document.getElementById('errorBibliografiaMedico');

    const nombresValidos = validarLongitud(inputNombresMedico, labelErrorNombresMedico, 1, 20, 'El nombre debe tener entre 1 y 20 caracteres.')
    && validarSoloLetras(inputNombresMedico, labelErrorNombresMedico, 'El nombre solo puede contener letras.');
    const apellidosValidos = validarLongitud(inputApellidosMedico, labelErrorApellidosMedico, 1, 20, 'El apellido debe tener entre 1 y 20 caracteres.')
    && validarSoloLetras(inputApellidosMedico, labelErrorApellidosMedico, 'El apellido solo puede contener letras.');
    const edadValida = validarCampoObligatorio(inputEdadMedico, labelErrorEdadMedico, 'La edad es obligatoria.');
    const especialidadValida = validarCampoObligatorio(inputEspecialidadMedico, labelErrorEspecialidadMedico, 'La especialidad es obligatoria.');
    const inicioAtencionValido = validarCampoObligatorio(inputInicioAtencionMedico, labelErrorInicioAtencionMedico, 'La hora de inicio es obligatoria.');
    const finAtencionValido = validarCampoObligatorio(inputFinAtencionMedico, labelErrorFinAtencionMedico, 'La hora de fin es obligatoria.');
    const aniosDeExperienciaValidos = validarLongitud(inputAniosDeExperienciaMedico, labelErrorAniosDeExperienciaMedico, 1, 20, 'Los años de experiencia son obligatorios, si no cuenta con experiencia ingrese 0.');
    const bibliografiaValida = validarLongitud(inputBibliografiaMedico, labelErrorBibliografiaMedico, 10, 200, 'La bibliografía es opcional.');

    if (nombresValidos && apellidosValidos && edadValida && especialidadValida &&
        inicioAtencionValido && finAtencionValido && aniosDeExperienciaValidos && bibliografiaValida) {
        mostrarMensajeExito();
        const formulario = document.getElementById('formMedico');
        formulario.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
            formulario.reset();
        }, 2000);
        return false;
    } else {
        alert('Por favor, complete correctamente el formulario.');
        return false;
    }
}

function validarCamposMedicoAlCambiarFoco() {
    const inputNombresMedico = document.getElementById('nombresMedico');
    const labelErrorNombresMedico = document.getElementById('errorNombresMedico');
    inputNombresMedico.addEventListener('blur', () => validarLongitud(inputNombresMedico, labelErrorNombresMedico, 1, 20, 'El nombre debe tener entre 1 y 20 caracteres.'));

    inputNombresMedico.addEventListener('blur', () => {
    validarLongitud(inputNombresMedico, labelErrorNombresMedico, 1, 20, 'El nombre debe tener entre 1 y 20 caracteres.')
    && validarSoloLetras(inputNombresMedico, labelErrorNombresMedico, 'El nombre solo puede contener letras.');
    });



    const inputApellidosMedico = document.getElementById('apellidosMedico');
    const labelErrorApellidosMedico = document.getElementById('errorApellidosMedico');
    inputApellidosMedico.addEventListener('blur', () => {
    validarLongitud(inputApellidosMedico, labelErrorApellidosMedico, 1, 20, 'El apellido debe tener entre 1 y 20 caracteres.')
    && validarSoloLetras(inputApellidosMedico, labelErrorApellidosMedico, 'El apellido solo puede contener letras.');
    });


    const inputEdadMedico = document.getElementById('edadMedico');
    const labelErrorEdadMedico = document.getElementById('errorEdadMedico');
    inputEdadMedico.addEventListener('blur', () => validarCampoObligatorio(inputEdadMedico, labelErrorEdadMedico, 'La edad es obligatoria.'));

    const inputEspecialidadMedico = document.getElementById('especialidadMedico');
    const labelErrorEspecialidadMedico = document.getElementById('errorEspecialidadMedico');
    inputEspecialidadMedico.addEventListener('blur', () => validarCampoObligatorio(inputEspecialidadMedico, labelErrorEspecialidadMedico, 'La especialidad es obligatoria.'));

    const inputInicioAtencionMedico = document.getElementById('inicioAtencionMedico');
    const labelErrorInicioAtencionMedico = document.getElementById('errorInicioAtencionMedico');
    inputInicioAtencionMedico.addEventListener('blur', () => validarCampoObligatorio(inputInicioAtencionMedico, labelErrorInicioAtencionMedico, 'La hora de inicio es obligatoria.'));

    const inputFinAtencionMedico = document.getElementById('finAtencionMedico');
    const labelErrorFinAtencionMedico = document.getElementById('errorFinAtencionMedico');
    inputFinAtencionMedico.addEventListener('blur', () => validarCampoObligatorio(inputFinAtencionMedico, labelErrorFinAtencionMedico, 'La hora de fin es obligatoria.'));

    const inputAniosDeExperienciaMedico = document.getElementById('aniosDeExperienciaMedico');
    const labelErrorAniosDeExperienciaMedico = document.getElementById('errorAniosDeExperienciaMedico');
    inputAniosDeExperienciaMedico.addEventListener('blur', () => validarLongitud(inputAniosDeExperienciaMedico, labelErrorAniosDeExperienciaMedico, 1, 20, 'Los años de experiencia son obligatorios, si no cuenta con experiencia ingrese 0.'));

    const inputBibliografiaMedico = document.getElementById('bibliografiaMedico');
    const labelErrorBibliografiaMedico = document.getElementById('errorBibliografiaMedico');
    inputBibliografiaMedico.addEventListener('blur', () => validarLongitud(inputBibliografiaMedico, labelErrorBibliografiaMedico, 10, 200, 'La bibliografía es opcional.'));
}


function validarFormularioPaciente() {
    const inputNombresPaciente = document.getElementById('nombresPaciente');
    const inputApellidosPaciente = document.getElementById('apellidosPaciente');
    const inputsGeneroPaciente = document.getElementsByName('genero');

    const labelErrorNombresPaciente = document.getElementById('errorNombresPaciente');
    const labelErrorApellidosPaciente = document.getElementById('errorApellidosPaciente');
    const labelErrorGeneroPaciente = document.getElementById('errorGenero');

    const nombresValidos = validarLongitud(inputNombresPaciente, labelErrorNombresPaciente, 1, 20, 'El nombre debe tener entre 1 y 20 caracteres.')
    && validarSoloLetras(inputNombresPaciente, labelErrorNombresPaciente, 'El nombre solo puede contener letras.');
    const apellidosValidos = validarLongitud(inputApellidosPaciente, labelErrorApellidosPaciente, 1, 20, 'Los apellidos deben tener entre 1 y 20 caracteres.')
    && validarSoloLetras(inputApellidosPaciente, labelErrorApellidosPaciente, 'Los apellidos solo pueden contener letras.');    const generoValido = validarGenero(inputsGeneroPaciente, labelErrorGeneroPaciente, 'El género es obligatorio.');

    if (nombresValidos && apellidosValidos && generoValido) {
        mostrarMensajeExito();
        const formulario = document.getElementById('formPaciente');
        formulario.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
            formulario.reset();
        }, 2000);
        return false;
    } else {
        alert('Por favor, complete correctamente el formulario.');
        return false;
    }
}

function validarCamposPacienteAlCambiarFoco() {
    const inputNombresPaciente = document.getElementById('nombresPaciente');
    const labelErrorNombresPaciente = document.getElementById('errorNombresPaciente');
    inputNombresPaciente.addEventListener('blur', () => {
    validarLongitud(inputNombresPaciente, labelErrorNombresPaciente, 1, 20, 'El nombre debe tener entre 1 y 20 caracteres.')
    && validarSoloLetras(inputNombresPaciente, labelErrorNombresPaciente, 'El nombre solo puede contener letras.');
    });


    const inputApellidosPaciente = document.getElementById('apellidosPaciente');
    const labelErrorApellidosPaciente = document.getElementById('errorApellidosPaciente');
    inputApellidosPaciente.addEventListener('blur', () => {
    validarLongitud(inputApellidosPaciente, labelErrorApellidosPaciente, 1, 20, 'Los apellidos deben tener entre 1 y 20 caracteres.')
    && validarSoloLetras(inputApellidosPaciente, labelErrorApellidosPaciente, 'Los apellidos solo pueden contener letras.');
    });

    const inputsGeneroPaciente = document.getElementsByName('genero');
    const labelErrorGeneroPaciente = document.getElementById('errorGenero');
    Array.from(inputsGeneroPaciente).forEach(input =>
        input.addEventListener('change', () => validarGenero(inputsGeneroPaciente, labelErrorGeneroPaciente, 'El género es obligatorio.'))
    );

    
}



function validarFormularioCita() {
    const inputFecha = document.getElementById('fecha');
    const inputHoraInicio = document.getElementById('horaInicio');
    const inputHoraFin = document.getElementById('horaFin');
    const inputMedicoSelect = document.getElementById('medicoSelect');
    const inputPacienteSelect = document.getElementById('pacienteSelect');

    const labelErrorFecha = document.getElementById('errorFecha');
    const labelErrorHoraInicio = document.getElementById('errorHoraInicio');
    const labelErrorHoraFin = document.getElementById('errorHoraFin');
    const labelErrorMedicoSelect = document.getElementById('errorMedicoSelect');
    const labelErrorPacienteSelect = document.getElementById('errorPacienteSelect');

    const fechaValida = validarLongitud(inputFecha, labelErrorFecha, 1, 20, 'La fecha es obligatoria.');
    const horaInicioValida = validarCampoObligatorio(inputHoraInicio, labelErrorHoraInicio, 'La hora de inicio es obligatoria.');
    const horaFinValida = validarCampoObligatorio(inputHoraFin, labelErrorHoraFin, 'La hora de fin es obligatoria.');
    const medicoValido = validarSeleccion(inputMedicoSelect, labelErrorMedicoSelect, 'Debe seleccionar un médico.');
    const pacienteValido = validarSeleccion(inputPacienteSelect, labelErrorPacienteSelect, 'Debe seleccionar un paciente.');

    if (fechaValida && horaInicioValida && horaFinValida && medicoValido && pacienteValido) {
        mostrarMensajeExito();
        const formulario = document.getElementById('formCitas');
        formulario.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
            formulario.reset();
        }, 2000);
        return false;
    } else {
        alert('Por favor, complete correctamente el formulario.');
        return false;
    }
}

function validarCamposCitaAlCambiarFoco() {
    const inputFecha = document.getElementById('fecha');
    const labelErrorFecha = document.getElementById('errorFecha');
    inputFecha.addEventListener('blur', () => validarLongitud(inputFecha, labelErrorFecha, 1, 20, 'La fecha es obligatoria.'));

    const inputHoraInicio = document.getElementById('horaInicio');
    const labelErrorHoraInicio = document.getElementById('errorHoraInicio');
    inputHoraInicio.addEventListener('blur', () => validarCampoObligatorio(inputHoraInicio, labelErrorHoraInicio, 'La hora de inicio es obligatoria.'));

    const inputHoraFin = document.getElementById('horaFin');
    const labelErrorHoraFin = document.getElementById('errorHoraFin');
    inputHoraFin.addEventListener('blur', () => validarCampoObligatorio(inputHoraFin, labelErrorHoraFin, 'La hora de fin es obligatoria.'));

    const inputMedicoSelect = document.getElementById('medicoSelect');
    const labelErrorMedicoSelect = document.getElementById('errorMedicoSelect');
    inputMedicoSelect.addEventListener('blur', () => validarSeleccion(inputMedicoSelect, labelErrorMedicoSelect, 'Debe seleccionar un médico.'));

    const inputPacienteSelect = document.getElementById('pacienteSelect');
    const labelErrorPacienteSelect = document.getElementById('errorPacienteSelect');
    inputPacienteSelect.addEventListener('blur', () => validarSeleccion(inputPacienteSelect, labelErrorPacienteSelect, 'Debe seleccionar un paciente.'));
}



document.addEventListener('DOMContentLoaded', () => {
    validarCamposMedicoAlCambiarFoco();
    validarCamposPacienteAlCambiarFoco();
    validarCamposCitaAlCambiarFoco();
});



