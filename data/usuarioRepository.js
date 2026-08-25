const fs = require("fs");
const path = require("path");

const diretorio = path.join(__dirname, "usuarios.json");

const listarUsuarios = () => {
  const dados = fs.readFileSync(diretorio, "utf-8");

  return JSON.parse(dados);
};

module.exports = {
  listarUsuarios,
}