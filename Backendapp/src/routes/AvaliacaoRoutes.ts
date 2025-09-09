import { Router } from "express";
import {
  buscarTodasAvaliacoes,
  buscarAvaliacaoPorId,
  criarAvaliacao,
  atualizarAvaliacao,
  deletarAvaliacao,
} from "../controllers/AvaliacaoController";

const router = Router();

router.get("/avaliacoes", buscarTodasAvaliacoes);
router.get("/avaliacoes/:id", buscarAvaliacaoPorId);
router.post("/avaliacoes", criarAvaliacao);
router.put("/avaliacoes/:id", atualizarAvaliacao);
router.delete("/avaliacoes/:id", deletarAvaliacao);

export default router;
