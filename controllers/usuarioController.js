const listarUsuarios = (req, res) => {
  res.json({
    message: "Lista de usuários."
  });
};

module.exports = {
  listarUsuarios,
}