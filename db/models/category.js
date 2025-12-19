import { DataTypes } from "sequelize";
import sequelize from "../db.connection.js";

export const Category = sequelize.define('Category', {
  name: { type: DataTypes.STRING, allowNull: false }
});
