import { Router } from "express";
import UseCasesFactory from "../factories/usecases.factory.js";
import DronesController from "../controllers/drones.controller.js";

const router = Router();
const controller = new DronesController(
  UseCasesFactory.getRegistrarReporte(),
  UseCasesFactory.getListarDrones()
);

router.post("/", controller.registrar);
router.get("/", controller.listar);

export default router;
