const express = require("express");
const router = express.Router();
const { Article } = require("../models");
const { Comment } = require("../models");

router.get("/article/:id/comments", async (req, res) => {
  try {
    const articleExist = await Article.findByPk(req.params.id);
    if (!articleExist) {
      return res.status(404).json({ error: "article does not exist" });
    }
    const comments = await Comment.findAll({
      where: {
        articleId: req.params.id,
      },
    });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: "error get data from db" });
  }
});

router.get("/article/:id/comment/:comment_id", async (req, res) => {
  try {
    const articleExist = await Article.findByPk(req.params.id);
    if (!articleExist) {
      return res.status(404).json({ error: "article does not exist" });
    }
    const comment = await Comment.findOne({
      // если коммента нет - вернет null, а findAll возвращает пустой массив и он проверку не проходит на существование
      where: {
        articleId: req.params.id,
        id: req.params.comment_id,
      },
    });
    if (!comment) {
      return res.status(404).json({ error: "comment does not exist" });
    }
    res.json(comment);
  } catch (err) {
    res.status(500).json({ error: "error get data from db" });
  }
});

router.post("/article/:id/comment", async (req, res) => {
  try {
    const articleExist = await Article.findByPk(req.params.id);
    if (!articleExist) {
      return res.status(404).json({ error: "article does not exist" });
    }
    const text = req.body.text ? String(req.body.text).trim() : "";
    if (!text) {
      return res.status(400).json({ error: "text is empty" });
    }
    const comment = await Comment.create({
      articleId: req.params.id,
      text: req.body.text,
    });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: "something went wrong with db" });
  }
});

router.patch("/article/:id/comment/:comment_id", async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    const comment = await Comment.findOne({
      where: {
        articleId: req.params.id,
        id: req.params.comment_id,
      },
    });
    if (!article || !comment) {
      return res
        .status(404)
        .json({ error: "article or comment does not exist" });
    }
    const text =
      req.body.text !== undefined ? String(req.body.text).trim() : comment.text;
    if (!text) {
      return res.status(400).json({ error: "cannot update empty fields" });
    }
    await comment.update({
      text: text,
    });
    res.json(comment);
  } catch (err) {
    res.status(500).json({ error: "error get data from db" });
  }
});

router.delete("/article/:id/comment/:comment_id", async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    const comment = await Comment.findOne({
      where: {
        articleId: req.params.id,
        id: req.params.comment_id,
      },
    });
    if (!article || !comment) {
      return res
        .status(404)
        .json({ error: "article or comment does not exist" });
    }
    await Comment.destroy({
      where: {
        id: req.params.comment_id,
      },
    });
    res.json({ info: "deleted complete" });
  } catch (err) {
    res.status(500).json({ error: "error get data from db" });
  }
});

module.exports = router;
