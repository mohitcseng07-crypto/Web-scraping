import { DataTypes } from "sequelize";
import { sequelize } from "./connection.js";

export const AsinHistory = sequelize.define("asin_history", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  asin: { type: DataTypes.STRING(30), allowNull: false },
  original_title: { type: DataTypes.TEXT },
  optimized_title: { type: DataTypes.TEXT },
  original_bullets: { type: DataTypes.TEXT },
  optimized_bullets: { type: DataTypes.TEXT },
  original_desc: { type: DataTypes.TEXT },
  optimized_desc: { type: DataTypes.TEXT },
  keywords: { type: DataTypes.TEXT },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  timestamps: false
});
