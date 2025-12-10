'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class QualityMetric extends Model {
    static associate(models) {
      QualityMetric.belongsTo(models.Report, {
        foreignKey: 'reportId',
        as: 'report'
      });
    }
  }
  QualityMetric.init({
    reportId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Reports',
        key: 'id'
      }
    },
    completeness: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    timeliness: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    accuracy: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    legality: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    legibility: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    overallQuality: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  }, {
    sequelize,
    modelName: 'QualityMetric',
  });
  return QualityMetric;
};