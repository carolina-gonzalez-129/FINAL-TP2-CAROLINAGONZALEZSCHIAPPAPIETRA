class ZonasController {
  constructor(listarZonas) {
    this.listarZonas = listarZonas;
  }

  listar = async (req, res) => {
    try {
      const zonas = await this.listarZonas.ejecutar();
      res.status(200).json(zonas);
    } catch (error) {
      res.status(500).json({ error: "Error interno del servidor" });
    }
  };
}

export default ZonasController;
