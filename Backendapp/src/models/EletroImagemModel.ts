import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class EletroImagem extends Model {
  public id!: number;
  public produto_id!: number;
  public url!: string;
}

EletroImagem.init(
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
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "eletro_imagens",
    timestamps: false,
  }
);

export default EletroImagem;
