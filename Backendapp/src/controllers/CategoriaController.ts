import type { Request, Response } from "express";
import Categoria from "../models/categoriaModel";

export const buscarTodasCategorias = async (req: Request, res: Response) => {
  try {
    const categorias = await Categoria.findAll();
    res.status(200).json(categorias);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao buscar categorias: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao buscar categorias");
    }
  }
};

export const buscarCategoriaPorId = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const categoria = await Categoria.findByPk(id);
    if (categoria) {
      res.status(200).json(categoria);
    } else {
      res.status(404).json({ error: "Categoria não encontrada" });
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao buscar categoria: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao buscar categoria");
    }
  }
};

export const criarCategoria = async (req: Request, res: Response) => {
  const dados = {
    nome: req.body.nome,
  };
  try {
    const novaCategoria = await Categoria.create(dados);
    res.status(201).json(novaCategoria);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao criar categoria: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao criar categoria");
    }
  }
};

export const atualizarCategoria = async (req: Request, res: Response) => {
  const { id } = req.params;
  const dados = {
    nome: req.body.nome,
  };
  try {
    const categoria = await Categoria.findByPk(id);
    if (!categoria) {
      return res.status(404).json({ error: "Categoria não encontrada" });
    }

    await categoria.update(dados);
    res.status(200).json(categoria);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao atualizar categoria: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao atualizar categoria");
    }
  }
};

export const deletarCategoria = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const categoria = await Categoria.findByPk(id);
    if (!categoria) {
      return res.status(404).json({ error: "Categoria não encontrada" });
    }

    await categoria.destroy();
    res.status(204).send();
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao deletar categoria: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao deletar categoria");
    }
  }
};
