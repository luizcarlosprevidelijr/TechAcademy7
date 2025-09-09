import { Router } from "express";
import {
  buscarTodasCategorias,
  buscarCategoriaPorId,
  criarCategoria,
  atualizarCategoria,
  deletarCategoria,
} from "../controllers/CategoriaController";

const router = Router();

router.get("/categorias", buscarTodasCategorias);
router.get("/categorias/:id", buscarCategoriaPorId);
router.post("/categorias", criarCategoria);
router.put("/categorias/:id", atualizarCategoria);
router.delete("/categorias/:id", deletarCategoria);

export default router;
