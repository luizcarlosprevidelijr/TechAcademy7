import { Router } from "express";
import {
  buscarTodasImagens,
  buscarImagemPorId,
  criarImagem,
  atualizarImagem,
  deletarImagem,
} from "../controllers/EletroImagemController";

const router = Router();

router.get("/imagens", buscarTodasImagens);
router.get("/imagens/:id", buscarImagemPorId);
router.post("/imagens", criarImagem);
router.put("/imagens/:id", atualizarImagem);
router.delete("/imagens/:id", deletarImagem);

export default router;
