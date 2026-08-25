const express = require("express");
const app = express();

const rotas = require("./routes/index");
app.use(rotas);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor iniciado na porta ${PORT}.`);
});