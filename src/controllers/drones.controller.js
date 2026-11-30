import ValidacionError from "../models/ValidacionError.js";

class DronesController {
  constructor(registrarReporte, listarDrones) {
    this.registrarReporte = registrarReporte;
    this.listarDrones = listarDrones;
  }

  registrar = async (req, res) => {
    try {
      const resultado = await this.registrarReporte.ejecutar(req.body);
      res.status(201).json(resultado);
    } catch (error) {
      if (error instanceof ValidacionError) {
        return res.status(400).json({ guardado: false });
      }
      res.status(500).json({ guardado: false });
    }
  };

  listar = async (req, res) => {
    try {
      const drones = await this.listarDrones.ejecutar();
      res.status(200).json(drones);
    } catch (error) {
      res.status(500).json({ error: "Error interno del servidor" });
    }
  };
}

export default DronesController;
