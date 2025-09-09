import express from "express";
import cors from "cors";
import sequelize from "./config/database";

import "./models/categoriaModel";
import "./models/EletroModel";
import "./models/EletroImagemModel";
import "./models/ComentarioModel";
import "./models/AvaliacaoModel";
import "./models/UserModel";

import loginRoutes from "./routes/LoginRoutes";
import userRoutes from "./routes/UserRoutes";
import eletroRoutes from "./routes/EletroRoutes";
import eletroImagemRoutes from "./routes/EletroImagemRoutes";
import comentarioRoutes from "./routes/ComentarioRoutes";
import avaliacaoRoutes from "./routes/AvaliacaoRoutes";
import categoriaRoutes from "./routes/CategoriaRoutes";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(loginRoutes);
app.use(userRoutes);
app.use(eletroRoutes);
app.use(eletroImagemRoutes);
app.use(comentarioRoutes);
app.use(avaliacaoRoutes);
app.use(categoriaRoutes);

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log("Banco sincronizado com sucesso!");
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((error: unknown) => {
    console.error("Erro ao sincronizar o banco de dados:", error);
  });
