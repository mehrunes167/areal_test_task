require("dotenv").config();
const express = require("express");
const cors = require("cors");
const articles = require("./routes/articles");
// const comments = require("./routes/comments");
// const analytic = require("./routes/analytic");
const { sequelize } = require("./models");
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use("/", articles);
// app.use("/comments", comments);
// app.use("/analytic", analytic);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

async function start() {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
}

start();
