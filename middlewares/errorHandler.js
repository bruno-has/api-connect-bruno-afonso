const ValidationError = require("../errors/ValidationError");
const Conflict = require("../errors/Conflict");
const NotFoundError = require("../errors/NotFoundError");

function errorHandler(err, req, res, next) {
  if (err instanceof ValidationError) {
    return res.status(err.status).json({
      error: err.message,
    })
  }

  if (err instanceof Conflict) {
    return res.status(err.status).json({
      error: err.message,
    })
  }

  if (err instanceof NotFoundError) {
    return res.status(err.status).json({
      error: err.message,
    })
  }

  console.error(err);
  return res.status(500).json({
    error: "Erro interno no servidor. Por favor, tente novamente mais tarde."
  })
}

module.exports = errorHandler;