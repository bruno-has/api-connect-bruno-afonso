const usuarioRepository = require("../data/usuarioRepository");

const listarUsuarios = () => {
  return usuarioRepository.listarUsuarios();
}

module.exports = {
  listarUsuarios,
}