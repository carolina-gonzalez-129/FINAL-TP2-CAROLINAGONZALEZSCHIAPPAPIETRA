import Dron from "../models/Dron.js";
import distanciaGPS from "../models/distanciaGPS.js";

const DISTANCIA_ALERTA = 120; // metros

class RegistrarReporte {
  constructor(dronesDAO, zonasDAO) {
    this.dronesDAO = dronesDAO;
    this.zonasDAO = zonasDAO;
  }

  ejecutar = async (datos) => {
    const dron = new Dron(datos); // valida; si falla, lanza ValidacionError y no se guarda nada
    await this.dronesDAO.guardar(dron);
    const alerta = await this.#calcularAlerta(dron);
    return { guardado: true, alerta };
  };

  #calcularAlerta = async (dron) => {
    const zonas = await this.zonasDAO.listar();
    let masCercana = null;

    for (const zona of zonas) {
      const distancia = distanciaGPS(dron.latitud, dron.longitud, zona.latitud, zona.longitud);
      const enRiesgo = distancia < DISTANCIA_ALERTA && dron.altura < zona.alturaMaxima;
      if (enRiesgo && (!masCercana || distancia < masCercana.distancia)) {
        masCercana = { zona, distancia };
      }
    }

    if (!masCercana) return null;
    return {
      idZona: masCercana.zona.idZona,
      nombre: masCercana.zona.nombre,
      distanciaGPS: Math.round(masCercana.distancia * 100) / 100,
      altura: dron.altura,
    };
  };
}

export default RegistrarReporte;
