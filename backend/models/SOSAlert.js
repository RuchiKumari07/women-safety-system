const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

console.log("🚨 SOSAlert model file loaded");

const SOSAlert = sequelize.define("SOSAlert", {
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  latitude: {
    type: DataTypes.STRING,
    allowNull: false
  },
  longitude: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: "ACTIVE"
  }
});

module.exports = SOSAlert;