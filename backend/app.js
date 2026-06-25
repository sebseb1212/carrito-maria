const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const rutas = require("./routes/routers");
const carritoRoutas = require("./routes/carritoRoutes");

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

app.use(rutas);
app.use(carritoRoutas);

app.listen(process.env.PORT, () => {
  console.log("Servidor corriendo en puerto " + process.env.PORT);
});