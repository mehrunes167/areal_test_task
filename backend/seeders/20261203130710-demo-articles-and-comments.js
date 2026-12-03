"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const articles = await queryInterface.bulkInsert(
      "Articles",
      [
        {
          title:
            "Ада Лавлейс: история женщины, которая создала первую в мире программу",
          text: "В 19 веке, когда еще не было компьютеров и программирования, в Великобритании появилась первая программа. Ее создала дочь знаменитого поэта Джорджа Байрона — женщина-математик Ада Лавлейс.",
          createdAt: new Date("2026-12-01T10:00:00Z"),
          updatedAt: new Date("2026-12-01T10:00:00Z"),
        },
        {
          title: "Здоровый сон: как выспаться и почему это важно",
          text: "Человек спит примерно треть жизни. Здоровый сон — ключевой фактор, который напрямую влияет на наше здоровье, настроение и способность достигать поставленных целей. С недосыпанием или плохим качеством сна сталкивался почти каждый. Но сон можно улучшить, если правильно организовать свой режим и создать хорошие условия для отдыха.",
          createdAt: new Date("2026-12-02T11:00:00Z"),
          updatedAt: new Date("2026-12-02T11:00:00Z"),
        },
        {
          title: "Здоровое питание",
          text: "Здоровое питание на протяжении всей жизни способствует профилактике любых проявлений неполноценного питания, а также целого ряда неинфекционных заболеваний (НИЗ) и нарушений здоровья.",
          createdAt: new Date("2026-12-03T10:00:00Z"),
          updatedAt: new Date("2026-12-03T10:00:00Z"),
        },
      ],
      { returning: true },
    );
    await queryInterface.bulkInsert("Comments", [
      {
        text: "Хорошая статья, спасибо",
        articleId: articles[0].id,
        createdAt: new Date("2026-12-01T11:00:00Z"),
        updatedAt: new Date("2026-12-01T11:00:00Z"),
      },
      {
        text: "Хотелось бы больше информации",
        articleId: articles[0].id,
        createdAt: new Date("2026-12-02T11:10:00Z"),
        updatedAt: new Date("2026-12-02T11:10:00Z"),
      },
      {
        text: "Полезно, спасибо",
        articleId: articles[1].id,
        createdAt: new Date("2026-12-03T11:20:00Z"),
        updatedAt: new Date("2026-12-03T11:20:00Z"),
      },
      {
        text: "Очень помогло!",
        articleId: articles[1].id,
        createdAt: new Date("2026-12-03T11:30:00Z"),
        updatedAt: new Date("2026-12-03T11:30:00Z"),
      },
      {
        text: "Да, это очень важно",
        articleId: articles[2].id,
        createdAt: new Date("2026-12-03T12:00:00Z"),
        updatedAt: new Date("2026-12-03T12:00:00Z"),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Comments", null, {});
    await queryInterface.bulkDelete("Articles", null, {});
  },
};
