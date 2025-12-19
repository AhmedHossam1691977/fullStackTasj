import { DataTypes } from "sequelize";
import { User } from "./user.js";
import sequelize from "../db.connection.js";

export const Cart = sequelize.define("Cart", {
  status: { type: DataTypes.STRING, defaultValue: "active" },
  totalPrice: { type: DataTypes.FLOAT, defaultValue: 0 } 
});


