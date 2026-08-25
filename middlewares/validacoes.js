const ValidationError = require("../errors/ValidationError");

function validarNome(req, res, next) {
  const { nome } = req.body;

  if (typeof nome !== "string" || nome.trim() === "" || nome.trim().length < 3) {
    return next(new ValidationError ("Nome inválido."))
  }

  req.nome = nome.trim();

  next();
}

function validarEmail(req, res, next) {
  const { email } = req.body;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (typeof email !== "string" || !emailRegex.test(email.trim())) {
    return next(new ValidationError ("Email inválido."))
  }

  req.email = email.trim();

  next();
}

module.exports = {
  validarNome,
  validarEmail,
}