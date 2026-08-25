const usuarioRepository = require("../data/usuarioRepository");
const Conflict = require("../errors/Conflict");

async function listarUsuarios() {
  return await usuarioRepository.listarUsuarios();
}

async function criarUsuario(nome, email) {
  const emailExistente = await usuarioRepository.buscarUsuarioPorEmail(email);

  if (emailExistente) {
    throw new Conflict("Email já cadastrado.")
  }

  const novoUsuario = await usuarioRepository.criarUsuario(nome, email);

  return {
    mensagem: "Usuário cadastrado com sucesso.",
    usuario: novoUsuario
  }
}

module.exports = {
  listarUsuarios,
  criarUsuario,
}