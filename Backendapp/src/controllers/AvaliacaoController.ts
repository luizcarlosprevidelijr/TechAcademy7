import type { Request, Response } from "express";
import Avaliacao from "../models/AvaliacaoModel";

export const buscarTodasAvaliacoes = async (req: Request, res: Response) => {
  try {
    const avaliacoes = await Avaliacao.findAll();
    res.status(200).json(avaliacoes);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao buscar avaliações: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao buscar avaliações");
    }
  }
};

export const buscarAvaliacaoPorId = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const avaliacao = await Avaliacao.findByPk(id);
    if (avaliacao) {
      res.status(200).json(avaliacao);
    } else {
      res.status(404).json({ error: "Avaliação não encontrada" });
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao buscar avaliação: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao buscar avaliação");
    }
  }
};

export const criarAvaliacao = async (req: Request, res: Response) => {
  const dados = {
    produto_id: req.body.produto_id,
    usuario_id: req.body.usuario_id,
    nota: req.body.nota,
  };
  try {
    const novaAvaliacao = await Avaliacao.create(dados);
    res.status(201).json(novaAvaliacao);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao criar avaliação: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao criar avaliação");
    }
  }
};

export const atualizarAvaliacao = async (req: Request, res: Response) => {
  const { id } = req.params;
  const dados = {
    produto_id: req.body.produto_id,
    usuario_id: req.body.usuario_id,
    nota: req.body.nota,
  };
  try {
    const avaliacao = await Avaliacao.findByPk(id);
    if (!avaliacao) {
      return res.status(404).json({ error: "Avaliação não encontrada" });
    }

    await avaliacao.update(dados);
    res.status(200).json(avaliacao);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao atualizar avaliação: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao atualizar avaliação");
    }
  }
};

export const deletarAvaliacao = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const avaliacao = await Avaliacao.findByPk(id);
    if (!avaliacao) {
      return res.status(404).json({ error: "Avaliação não encontrada" });
    }

    await avaliacao.destroy();
    res.status(204).send();
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao deletar avaliação: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao deletar avaliação");
    }
  }
};