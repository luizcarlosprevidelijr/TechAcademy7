import { Router } from "express";
import {
  buscarTodosEletronicos,
  buscarEletronicoPorId,
  criarEletronico,
  atualizarEletronico,
  deletarEletronico,
} from "../controllers/EletroController";

const router = Router();

router.get("/eletronicos", buscarTodosEletronicos);
router.get("/eletronicos/:id", buscarEletronicoPorId);
router.post("/eletronicos", criarEletronico);
router.put("/eletronicos/:id", atualizarEletronico);
router.delete("/eletronicos/:id", deletarEletronico);

export default router;
