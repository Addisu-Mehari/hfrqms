'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('QualityMetrics', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      reportId: {
        type: Sequelize.INTEGER
      },
      completeness: {
        type: Sequelize.BOOLEAN
      },
      timeliness: {
        type: Sequelize.BOOLEAN
      },
      accuracy: {
        type: Sequelize.BOOLEAN
      },
      legality: {
        type: Sequelize.BOOLEAN
      },
      legibility: {
        type: Sequelize.BOOLEAN
      },
      overallQuality: {
        type: Sequelize.BOOLEAN
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('QualityMetrics');
  }
};