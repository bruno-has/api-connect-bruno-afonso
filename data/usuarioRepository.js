const fs = require("fs/promises");
const path = require("path");

const diretorio = path.join(__dirname, "usuarios.json");

async function listarUsuarios() {
  const usuarios = await fs.readFile(diretorio, "utf-8");

  return JSON.parse(usuarios);
}

module.exports = {
  listarUsuarios,
}