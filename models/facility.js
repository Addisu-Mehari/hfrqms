'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Facility extends Model {
    static associate(models) {
      Facility.hasMany(models.Report, {
        foreignKey: 'facilityId',
        as: 'reports'
      });
    }
  }
  Facility.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    region: {
      type: DataTypes.STRING,
      allowNull: false
    },
    zone: DataTypes.STRING,
    woreda: DataTypes.STRING,
    hub: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Facility',
  });
  return Facility;
};