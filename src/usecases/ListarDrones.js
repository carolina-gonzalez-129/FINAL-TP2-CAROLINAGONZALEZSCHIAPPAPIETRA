class ListarDrones {
  constructor(dronesDAO) {
    this.dronesDAO = dronesDAO;
  }

  ejecutar = async () => this.dronesDAO.listar();
}

export default ListarDrones;
