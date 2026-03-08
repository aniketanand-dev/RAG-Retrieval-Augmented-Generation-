const express = require("express");
const path = require("path");
const app = express();
require("dotenv").config();
const sequelize = require("./config/db");
const routes = require("./routes/routes");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(routes);

sequelize
  .authenticate()
  .then(() => console.log("Database connected"))
  .catch((err) => {
    console.log("Database not connected");
  });

app.listen(process.env.PORT, () => {
  console.log(`Server run with port ${process.env.PORT}`);
});
