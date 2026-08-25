const usuarioService = require("../services/usuarioService");

const listarUsuarios = (req, res) => {
  const usuarios = usuarioService.listarUsuarios();

  res.json(usuarios);
};

module.exports = {
  listarUsuarios,
}