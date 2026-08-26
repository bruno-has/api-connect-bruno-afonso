const usuarioService = require("../services/usuarioService");

async function listarUsuarios(req, res, next) {
  try {
    const usuarios = await usuarioService.listarUsuarios();

    return res.status(200).json({
      data: usuarios,
    });
  } catch (error) {
    next(error);
  }
}

async function buscarUsuario(req, res, next) {
  try {
    const usuario = await usuarioService.buscarUsuario(req.id);

    return res.status(200).json({
      data: usuario,
    })
  } catch (error) {
    next(error);
  }
}

async function criarUsuario(req, res, next) {
  try {
    const criar = await usuarioService.criarUsuario(req.nome, req.email);

    return res.status(201).json({
      data: criar,
    });
  } catch (error) {
    next(error);
  }
}

async function atualizarParcialUsuario(req, res, next) {
  try {
    const atualizar = await usuarioService.atualizarParcialUsuario({
      id: req.id, 
      nome: req.nome, 
      email: req.email
    });

    return res.status(200).json({
      data: atualizar,
    });

  } catch (error) {
    next(error);
  }
}

async function removerUsuario(req, res, next) {
  try {
    const remover = await usuarioService.removerUsuario(req.id);

    return res.status(200).json({
      data: remover,
    })

  } catch (error) {
    next(error);
  }
}

module.exports = {
  listarUsuarios,
  buscarUsuario,
  criarUsuario,
  atualizarParcialUsuario,
  removerUsuario,
};
