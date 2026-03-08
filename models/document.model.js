const sequelize = require("./../config/db");
const DataTypes = require("sequelize");
const Document = sequelize.define(
  "documents",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    content: {
      type: DataTypes.TEXT,
    },
    embedding: {
      type: DataTypes.TEXT,
      get() {
        return this.getDataValue("embedding");
      },
    },
  },
  {
    timestamps: false,
  },
);

module.exports = Document;
