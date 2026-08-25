function errorHandler(err, req, res, next) {

  console.error(err);
  return res.status(500).json({
    error: "Erro interno no servidor. Por favor, tente novamente mais tarde."
  })
}

module.exports = errorHandler;