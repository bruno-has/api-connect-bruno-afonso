const usuarioRepository = require("../data/usuarioRepository");

async function listarUsuarios() {
  return await usuarioRepository.listarUsuarios();
}

module.exports = {
  listarUsuarios,
}