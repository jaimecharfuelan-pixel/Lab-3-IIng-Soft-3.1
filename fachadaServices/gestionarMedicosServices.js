class GestionarMedicos {
  constructor(repoMedico) {
    this.repoMedico = repoMedico
  }

  registrarMedico(nombre, apellidos, edad, especialidad, inicioAtencion, finAtencion, aniosDeExperiencia, bibliografia ) {
    const id = this.repoMedico.siguienteId();
    const medico = new Medico(id, nombre, apellidos, edad, especialidad, inicioAtencion, finAtencion, aniosDeExperiencia, bibliografia);
    this.repoMedico.agregar(medico);
    return medico

  }

  listarMedicos() {
   return this.repoMedico.obtenerTodos();
  }

  buscarMedico(id) {
    return this.repoMedico.buscarPorId(id);
  }
}

const gestionarMedicos = new GestionarMedicos(medicoRepo);

