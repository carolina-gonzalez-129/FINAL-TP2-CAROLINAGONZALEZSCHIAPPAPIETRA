import DronesMemDAO from "../dao/DronesMemDAO.js";
import ZonasMemDAO from "../dao/ZonasMemDAO.js";

// Una sola instancia por DAO para que la memoria sea compartida
const dronesDAO = new DronesMemDAO();
const zonasDAO = new ZonasMemDAO();

const DAOFactory = {
  getDronesDAO: () => dronesDAO,
  getZonasDAO: () => zonasDAO,
};

export default DAOFactory;
