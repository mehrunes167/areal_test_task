"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Comments", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      text: {
        type: Sequelize.TEXT,
      },
      articleId: {
        type: Sequelize.INTEGER,
        allowNull: false, // нельзя создать коммент без привязки к статье
        onUpdate: "CASCADE", // при изменении id у статьи, он обновится у всех комментов
        onDelete: "CASCADE", // при удалении статьи, удалятся и  все комменты
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Comments");
  },
};
