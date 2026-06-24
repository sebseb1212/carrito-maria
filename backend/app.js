const express = require("express");
const cors = require("cors");
const session = require("express-session");
require("dotenv").config();

const app = express();
const rutas = require("./routes/routers");

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

app.use(session({
  secret: "mi_secreto",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false
  }
}));

app.use(rutas);

app.listen(process.env.PORT, () => {
  console.log("Servidor corriendo en puerto " + process.env.PORT);
});