import type { Request, Response } from "express";
import EletroImagem from "../models/EletroImagemModel";

export const buscarTodasImagens = async (req: Request, res: Response) => {
  try {
    const imagens = await EletroImagem.findAll();
    res.status(200).json(imagens);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao buscar imagens: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao buscar imagens");
    }
  }
};

export const buscarImagemPorId = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const imagem = await EletroImagem.findByPk(id);
    if (imagem) {
      res.status(200).json(imagem);
    } else {
      res.status(404).json({ error: "Imagem não encontrada" });
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao buscar imagem: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao buscar imagem");
    }
  }
};

export const criarImagem = async (req: Request, res: Response) => {
  const dados = {
    produto_id: req.body.produto_id,
    url: req.body.url,
  };
  try {
    const novaImagem = await EletroImagem.create(dados);
    res.status(201).json(novaImagem);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao criar imagem: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao criar imagem");
    }
  }
};

export const atualizarImagem = async (req: Request, res: Response) => {
  const { id } = req.params;
  const dados = {
    produto_id: req.body.produto_id,
    url: req.body.url,
  };
  try {
    const imagem = await EletroImagem.findByPk(id);
    if (!imagem) {
      return res.status(404).json({ error: "Imagem não encontrada" });
    }

    await imagem.update(dados);
    res.status(200).json(imagem);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao atualizar imagem: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao atualizar imagem");
    }
  }
};

export const deletarImagem = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const imagem = await EletroImagem.findByPk(id);
    if (!imagem) {
      return res.status(404).json({ error: "Imagem não encontrada" });
    }

    await imagem.destroy();
    res.status(204).send();
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao deletar imagem: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao deletar imagem");
    }
  }
};
