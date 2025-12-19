import { DataTypes } from 'sequelize';
import sequelize from '../db.connection.js';

export const OTP = sequelize.define('OTP', {
  mobile: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  code: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});
