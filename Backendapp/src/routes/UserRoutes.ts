import { Router } from "express";
import {
  buscarTodosUsuarios,
  buscarUsuarioPorId,
  criarUsuario,
  atualizarUsuário,
  deletarUsuário,
} from "../controllers/UserController";

const router = Router();

router.get("/usuarios", buscarTodosUsuarios);
router.get("/usuarios/:id", buscarUsuarioPorId);
router.post("/usuarios", criarUsuario);
router.put("/usuarios/:id", atualizarUsuário);
router.delete("/usuarios/:id", deletarUsuário);

export default router;
