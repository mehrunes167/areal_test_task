const express = require("express");
const router = express.Router();
const { Article } = require("../models");
const { Comment } = require("../models");
const { Op } = require("sequelize");

router.get("/analytic/comments/", async (req, res) => {
  try {
    const dateFrom = new Date(Number(req.query.dateFrom));
    const dateTo = new Date(Number(req.query.dateTo));
    if (isNaN(dateFrom.getTime()) || isNaN(dateTo.getTime())) {
      return res.status(400).json({ error: "invalid date" });
    }
    const articles = await Article.findAll({
      include: [
        {
          model: Comment,
          where: {
            createdAt: { [Op.between]: [dateFrom, dateTo] },
          },
        },
      ],
    });
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: "error get data from db" });
  }
});

module.exports = router;
