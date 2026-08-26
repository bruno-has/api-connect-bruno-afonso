const usuarioRepository = require("../data/usuarioRepository");
const Conflict = require("../errors/Conflict");
const NotFoundError = require("../errors/NotFoundError");

async function listarUsuarios() {
  return await usuarioRepository.listarUsuarios();
}

async function buscarUsuario(id) {
  const usuario = await usuarioRepository.buscarUsuarioPorId(id);

  if (!usuario) {
    throw new NotFoundError("Usuário não encontrado.");
  }

  return usuario;
}

async function criarUsuario(nome, email) {
  const emailExistente = await usuarioRepository.buscarUsuarioPorEmail(email);

  if (emailExistente) {
    throw new Conflict("Email já cadastrado.");
  }

  const novoUsuario = await usuarioRepository.criarUsuario(nome, email);

  return {
    mensagem: "Usuário cadastrado com sucesso.",
    usuario: novoUsuario
  }
}

module.exports = {
  listarUsuarios,
  buscarUsuario,
  criarUsuario,
}