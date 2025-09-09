import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class Avaliacao extends Model {
  public id!: number;
  public produto_id!: number;
  public usuario_id!: number;
  public nota!: number;
  public created_at!: Date;
}

Avaliacao.init(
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
    nota: {
      type: DataTypes.DECIMAL(3, 2),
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
    tableName: "avaliacoes",
    timestamps: false,
  }
);

export default Avaliacao;