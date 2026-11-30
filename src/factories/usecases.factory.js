import DAOFactory from "./dao.factory.js";
import RegistrarReporte from "../usecases/RegistrarReporte.js";
import ListarDrones from "../usecases/ListarDrones.js";
import ListarZonas from "../usecases/ListarZonas.js";

// Inyecta los DAOs en los casos de uso
const UseCasesFactory = {
  getRegistrarReporte: () => new RegistrarReporte(DAOFactory.getDronesDAO(), DAOFactory.getZonasDAO()),
  getListarDrones: () => new ListarDrones(DAOFactory.getDronesDAO()),
  getListarZonas: () => new ListarZonas(DAOFactory.getZonasDAO()),
};

export default UseCasesFactory;
