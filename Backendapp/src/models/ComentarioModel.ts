import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class Comentario extends Model {
  public id!: number;
  public produto_id!: number;
  public usuario_id!: number;
  public texto!: string;
  public created_at!: Date;
}

Comentario.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    produto_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "eletronicos",
        key: "id",
      },
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "usuarios",
        key: "id",
      },
    },
    texto: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: "comentarios",
    timestamps: false,
  }
);

export default Comentario;
