import ValidacionError from "./ValidacionError.js";

const ID_VALIDO = /^[A-Za-z0-9]{6}$/;

const esNumero = (valor) => typeof valor === "number" && Number.isFinite(valor);

class Dron {
  constructor(datos) {
    Dron.validar(datos);
    const { id, latitud, longitud, altura } = datos;
    this.id = id;
    this.latitud = latitud;
    this.longitud = longitud;
    this.altura = altura;
    this.fechaActualizacion = new Date().toISOString();
  }

  static validar(datos) {
    if (!datos || typeof datos !== "object") throw new ValidacionError("Reporte inválido");
    const { id, latitud, longitud, altura } = datos;
    if (typeof id !== "string" || !ID_VALIDO.test(id)) throw new ValidacionError("id inválido");
    if (!esNumero(latitud)) throw new ValidacionError("latitud inválida");
    if (!esNumero(longitud)) throw new ValidacionError("longitud inválida");
    if (!esNumero(altura) || altura < 0) throw new ValidacionError("altura inválida");
  }
}

export default Dron;
