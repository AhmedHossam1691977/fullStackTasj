import { DataTypes } from "sequelize";
import sequelize from "../db.connection.js";

export const CartItem = sequelize.define("CartItem", {
  quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
});


