const express = require("express");

const app = express();
app.use(express.json());

const usuarioRoute = require("./routes/usuarioRoute");
app.use("/usuarios", usuarioRoute);

const errorHandler = require("./middlewares/errorHandler");
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor iniciado na porta ${PORT}.`);
});