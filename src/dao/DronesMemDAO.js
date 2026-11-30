class DronesMemDAO {
  #drones = [];

  // Si el dron ya existe, actualiza solo posición, altura y fecha; si no, lo agrega
  guardar = async (dron) => {
    const existente = this.#drones.find((d) => d.id === dron.id);
    if (existente) {
      existente.latitud = dron.latitud;
      existente.longitud = dron.longitud;
      existente.altura = dron.altura;
      existente.fechaActualizacion = dron.fechaActualizacion;
      return { ...existente };
    }
    this.#drones.push({ ...dron });
    return { ...dron };
  };

  listar = async () => this.#drones.map((d) => ({ ...d }));
}

export default DronesMemDAO;
