import { Router } from "express";
import UseCasesFactory from "../factories/usecases.factory.js";
import ZonasController from "../controllers/zonas.controller.js";

const router = Router();
const controller = new ZonasController(UseCasesFactory.getListarZonas());

router.get("/", controller.listar);

export default router;
