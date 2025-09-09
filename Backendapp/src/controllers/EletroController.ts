import type { Request, Response } from "express";
import Eletronico from "../models/EletroModel";

export const buscarTodosEletronicos = async (req: Request, res: Response) => {
  try {
    const eletronicos = await Eletronico.findAll();
    res.status(200).json(eletronicos);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao buscar eletrônicos: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao buscar eletrônicos");
    }
  }
};

export const buscarEletronicoPorId = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const eletronico = await Eletronico.findByPk(id);
    if (eletronico) {
      res.status(200).json(eletronico);
    } else {
      res.status(404).json({ error: "Eletrônico não encontrado" });
    }
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao buscar eletrônico: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao buscar eletrônico");
    }
  }
};

export const criarEletronico = async (req: Request, res: Response) => {
  const dados = {
    nome: req.body.nome,
    marca: req.body.marca,
    categoria_id: req.body.categoria_id,
    descricao: req.body.descricao,
    preco_min: req.body.preco_min,
    preco_max: req.body.preco_max,
  };
  try {
    const novoEletronico = await Eletronico.create(dados);
    res.status(201).json(novoEletronico);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao criar eletrônico: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao criar eletrônico");
    }
  }
};

export const atualizarEletronico = async (req: Request, res: Response) => {
  const { id } = req.params;
  const dados = {
    nome: req.body.nome,
    marca: req.body.marca,
    categoria_id: req.body.categoria_id,
    descricao: req.body.descricao,
    preco_min: req.body.preco_min,
    preco_max: req.body.preco_max,
  };
  try {
    const eletronico = await Eletronico.findByPk(id);
    if (!eletronico) {
      return res.status(404).json({ error: "Eletrônico não encontrado" });
    }

    await eletronico.update(dados);
    res.status(200).json(eletronico);
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao atualizar eletrônico: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao atualizar eletrônico");
    }
  }
};

export const deletarEletronico = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const eletronico = await Eletronico.findByPk(id);
    if (!eletronico) {
      return res.status(404).json({ error: "Eletrônico não encontrado" });
    }

    await eletronico.destroy();
    res.status(204).send();
  } catch (error: unknown) {
    if (error instanceof Error) {
      res.status(500).json("Erro ao deletar eletrônico: " + error.message);
    } else {
      res.status(500).json("Erro desconhecido ao deletar eletrônico");
    }
  }
};