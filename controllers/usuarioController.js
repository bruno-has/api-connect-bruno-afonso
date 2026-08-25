const usuarioService = require("../services/usuarioService");

async function listarUsuarios(req, res, next) {
  try {
    const usuarios = await usuarioService.listarUsuarios();

    return res.status(200).json({
      data: usuarios
    });

  } catch (error) {
    next(error);
  }
}

module.exports = {
  listarUsuarios,
}