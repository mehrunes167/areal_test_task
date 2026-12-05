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

router.get("/article/:id", async (req, res) => {
  try {
    const articleExist = await Article.findByPk(req.params.id);
    if (!articleExist) {
      return res.status(404).json({ error: "article does not exist" });
    }
    const article = await Article.findAll({
      where: {
        id: req.params.id,
      },
    });
    res.send(article);
  } catch (err) {
    res.status(500).json({ error: "error get data from db" });
  }
});

router.post("/article/", async (req, res) => {
  try {
    const title = req.body.title ? String(req.body.title).trim() : ""; // если в поле будет пустые символы(пробел) то
    const text = req.body.text ? String(req.body.text).trim() : ""; // без этой проверки ошибка 400 не словится, и пустая статья запишется или текст
    if (!title || !text) {
      return res.status(400).json({ error: "title or text is empty" });
    }
    const article = await Article.create({
      title: String(req.body.title),
      text: String(req.body.text),
    });
    res.status(201).json(article);
  } catch (err) {
    res.status(500).json({ error: "something went wrong with db" });
  }
});

router.patch("/article/:id", async (req, res) => {
  try {
    let article = await Article.findByPk(req.params.id);
    if (!article) {
      return res.status(404).json({ error: "article does not exist" });
    }
    const title =
      req.body.title !== undefined
        ? String(req.body.title).trim()
        : article.title;
    const text =
      req.body.text !== undefined ? String(req.body.text).trim() : article.text;
    if (!title || !text) {
      return res.status(400).json({ error: "cannot update emty fields" });
    }
    article = await article.update({
      title: title,
      text: text,
    });
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: "error get data from db" });
  }
});

router.delete("/article/:id", async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) {
      return res.status(404).json({ error: "article does not exist" });
    }
    await Article.destroy({
      where: {
        id: req.params.id,
      },
    });
    res.json({ info: "deleted complete" });
  } catch (err) {
    res.status(500).json({ error: "error get data from db" });
  }
});

module.exports = router;
