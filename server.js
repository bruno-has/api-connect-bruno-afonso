const express = require("express");

const app = express();

const usuarioRoute = require("./routes/usuarioRoute");
app.use(usuarioRoute);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor iniciado na porta ${PORT}.`);
});