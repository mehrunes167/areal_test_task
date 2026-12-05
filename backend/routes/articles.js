const express = require("express");
const router = express.Router();
const { Article } = require("../models");

router.get("/articles", async (req, res) => {
  try {
    const articles = await Article.findAll(); // расписано в документации sequelize.org - model quering
    res.send(articles);
  } catch (err) {
    res.status(500).json({ error: "error get data from db" });
  }
});

router.get("/article/:id", async (req, res, next) => {
  try {
    const articleExist = await Article.findByPk(req.params.id);
    if (!articleExist) {
      return res.status(404).json({ error: "article not found" });
    }
    const article = await Article.findAll({
      where: {
        id: req.params.id,
      },
    });
    res.send(article);
  } catch {
    res.status(500).json({ error: "error get data from db" });
  }
});
//  router.post("/article/", (req, res, next) => {
//     const article = await Article.create(
//   {
//     title: 'alice123',
//     text: true,
//   },
//   { fields: ['username'] },
// );

//  });
// app
//   .route("/")
//   .get((req, res) => {
//     res.send("Get a random book");
//   })
//   .post((req, res) => {
//     res.send("Add a book");
//   })
//   .put((req, res) => {
//     res.send("Update the book");
//   });

module.exports = router;
