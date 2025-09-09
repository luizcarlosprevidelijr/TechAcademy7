import type { Request, Response } from "express";
import Comentario from "../models/ComentarioModel";

export const buscarTodosComentarios = async (req: Request, res: Response) => {
  try {
    const comentarios = await Comentario.findAll();
    res.status(200).json(comentarios);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao buscar comentários: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao buscar comentários");
    }
  }
};

export const buscarComentarioPorId = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const comentario = await Comentario.findByPk(id);
    if (comentario) {
      res.status(200).json(comentario);
    } else {
      res.status(404).json({ error: "Comentário não encontrado" });
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao buscar comentário: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao buscar comentário");
    }
  }
};

export const criarComentario = async (req: Request, res: Response) => {
  const dados = {
    produto_id: req.body.produto_id,
    usuario_id: req.body.usuario_id,
    texto: req.body.texto,
  };
  try {
    const novoComentario = await Comentario.create(dados);
    res.status(201).json(novoComentario);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao criar comentário: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao criar comentário");
    }
  }
};

export const atualizarComentario = async (req: Request, res: Response) => {
  const { id } = req.params;
  const dados = {
    produto_id: req.body.produto_id,
    usuario_id: req.body.usuario_id,
    texto: req.body.texto,
  };
  try {
    const comentario = await Comentario.findByPk(id);
    if (!comentario) {
      return res.status(404).json({ error: "Comentário não encontrado" });
    }

    await comentario.update(dados);
    res.status(200).json(comentario);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao atualizar comentário: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao atualizar comentário");
    }
  }
};

export const deletarComentario = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const comentario = await Comentario.findByPk(id);
    if (!comentario) {
      return res.status(404).json({ error: "Comentário não encontrado" });
    }

    await comentario.destroy();
    res.status(204).send();
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao deletar comentário: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao deletar comentário");
    }   
  }
};