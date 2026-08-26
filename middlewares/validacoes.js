const ValidationError = require("../errors/ValidationError");

function validarID(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return next(new ValidationError("ID inválido."))
  }

  req.id = id;

  next();
}

function validarNome(req, res, next) {
  const { nome } = req.body;

  if (nome === undefined) {
    return next()
  }

  if (typeof nome !== "string" || nome.trim() === "" || nome.trim().length < 3) {
    return next(new ValidationError ("Nome inválido."))
  }

  req.nome = nome.trim();

  next();
}

function validarEmail(req, res, next) {
  const { email } = req.body;

  if (email === undefined) {
    return next()
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (typeof email !== "string" || !emailRegex.test(email.trim())) {
    return next(new ValidationError ("Email inválido."))
  }

  req.email = email.trim();

  next();
}

module.exports = {
  validarID,
  validarNome,
  validarEmail,
}