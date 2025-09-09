import jwt from "jsonwebtoken";
import Usuario from "../../models/UserModel";

const JWT_SECRET = process.env.JWT_SECRET || "segredo";
const JWT_EXPIRATION = "2h";

export const gerarToken = (usuario: Usuario): string => {
  return jwt.sign({ id: usuario.id, email: usuario.email }, JWT_SECRET, {
    expiresIn: JWT_EXPIRATION,
  });
};

export const verificarToken = (token: string) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};
