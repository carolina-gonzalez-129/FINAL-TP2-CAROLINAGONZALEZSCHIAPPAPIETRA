class ListarZonas {
  constructor(zonasDAO) {
    this.zonasDAO = zonasDAO;
  }

  ejecutar = async () => this.zonasDAO.listar();
}

export default ListarZonas;
