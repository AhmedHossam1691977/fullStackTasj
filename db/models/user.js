import { DataTypes } from 'sequelize';
import sequelize from '../db.connection.js';

export const User = sequelize.define('User', {
  fullName: { type: DataTypes.STRING, allowNull: false },
  mobile: { type: DataTypes.STRING, allowNull: false},
  role: { type: DataTypes.ENUM('admin', 'user'), allowNull: false, defaultValue: 'user' },
});

