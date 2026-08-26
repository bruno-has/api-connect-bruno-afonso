const fs = require("fs/promises");
const path = require("path");

const diretorio = path.join(__dirname, "usuarios.json");

async function listarUsuarios() {
  const usuarios = await fs.readFile(diretorio, "utf-8");

  return JSON.parse(usuarios);
}

async function buscarUsuarioPorId(id) {
  const usuarios = await listarUsuarios();

  const buscarUsuario = usuarios.find((usuario) => usuario.id === id);

  return buscarUsuario;
}

async function buscarUsuarioPorEmail(email) {
  const usuarios = await listarUsuarios();

  const buscarUsuario = usuarios.find((usuario) => usuario.email === email);

  return buscarUsuario;
}

async function buscarIndexUsuario(id) {
  const usuarios = await listarUsuarios();

  const indexUsuario = usuarios.findIndex((usuario) => usuario.id === id);

  return indexUsuario;
}

async function criarUsuario(nome, email) {
  const usuarios = await listarUsuarios();

  const novoId = usuarios.length > 0 ? Math.max(...usuarios.map(usuario => usuario.id)) + 1 : 1;

  const novoUsuario = {
    id: novoId,
    nome,
    email
  }

  usuarios.push(novoUsuario);

  await fs.writeFile(diretorio, JSON.stringify(usuarios, null, 2), "utf-8");

  return novoUsuario;
}

async function atualizarParcialUsuario(id, dados) {
  const usuarios = await listarUsuarios();
  const usuarioIndex = await buscarIndexUsuario(id);

  usuarios[usuarioIndex] = {...usuarios[usuarioIndex], ...dados};

  await fs.writeFile(diretorio, JSON.stringify(usuarios, null, 2), "utf-8");

  return usuarios[usuarioIndex];
}

async function removerUsuario(id) {
  const usuarios = await listarUsuarios();
  
  const novaLista = usuarios.filter((usuario) => usuario.id !== id);

  return await fs.writeFile(diretorio, JSON.stringify(novaLista, null, 2), "utf-8");
}

module.exports = {
  listarUsuarios,
  buscarUsuarioPorId,
  buscarUsuarioPorEmail,
  buscarIndexUsuario,
  criarUsuario,
  atualizarParcialUsuario,
  removerUsuario,
}