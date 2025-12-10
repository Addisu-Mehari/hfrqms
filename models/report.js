'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Report extends Model {
    static associate(models) {
      Report.belongsTo(models.Facility, {
        foreignKey: 'facilityId',
        as: 'facility'
      });
      
      Report.hasMany(models.QualityMetric, {
        foreignKey: 'reportId',
        as: 'qualityMetrics'
      });
    }
  }
  Report.init({
    facilityId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Facilities',
        key: 'id'
      }
    },
    reportingPeriod: {
      type: DataTypes.DATE,
      allowNull: false
    },
    submittedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'Report',
  });
  return Report;
};