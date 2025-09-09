import { Router } from "express";
import {
  buscarTodosComentarios,
  buscarComentarioPorId,
  criarComentario,
  atualizarComentario,
  deletarComentario,
} from "../controllers/ComentarioController";

const router = Router();

router.get("/comentarios", buscarTodosComentarios);
router.get("/comentarios/:id", buscarComentarioPorId);
router.post("/comentarios", criarComentario);
router.put("/comentarios/:id", atualizarComentario);
router.delete("/comentarios/:id", deletarComentario);

export default router;
