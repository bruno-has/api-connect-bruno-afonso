const usuarioRepository = require("../data/usuarioRepository");
const Conflict = require("../errors/Conflict");
const NotFoundError = require("../errors/NotFoundError");
const ValidationError = require("../errors/ValidationError");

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
  if (nome === undefined || email === undefined) {
    throw new ValidationError("Informe o nome e email para cadastrar usuário.");
  }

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

async function atualizarParcialUsuario(dados) {
  const camposPermitidos = ["nome", "email"];
  const valores = {};

  for (const campo of camposPermitidos) {
    if (dados[campo] !== undefined) {
      valores[campo] = dados[campo];
    }
  }

  if (Object.values(valores).length === 0) {
    throw new ValidationError("Informe nome ou email, ou os dois para atualizar o usuário.");
  }

  const indexUsuario = await usuarioRepository.buscarIndexUsuario(dados.id);
  if (indexUsuario === -1) {
    throw new NotFoundError("Usuário não encontrado.");
  }

  if (valores.email) {
    const emailExistente = await usuarioRepository.buscarUsuarioPorEmail(valores.email);

    if (emailExistente && emailExistente.id !== dados.id) {
      throw new Conflict("Email já cadastrado.");
    }
  }
  
  const atualizarUsuario = await usuarioRepository.atualizarParcialUsuario(dados.id, valores);

  return {
    mensagem: "Usuário atualizado com sucesso.",
    usuario: atualizarUsuario,
  }
}

async function removerUsuario(id) {
  const usuario = await usuarioRepository.buscarUsuarioPorId(id);

  if (!usuario) {
    throw new NotFoundError("Usuário não encontrado.");
  }

  await usuarioRepository.removerUsuario(id);

  return {
    mensagem: "Usuário removido com sucesso.",
  }
}

module.exports = {
  listarUsuarios,
  buscarUsuario,
  criarUsuario,
  atualizarParcialUsuario,
  removerUsuario,
}