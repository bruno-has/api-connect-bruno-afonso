const express = require("express");
const router = express.Router();

const usuarioController = require("../controllers/usuarioController");
const middleware = require("../middlewares/validacoes");

router.get("/", usuarioController.listarUsuarios);

router.get("/:id", 
  middleware.validarID,
  usuarioController.buscarUsuario
);

router.post("/", 
  middleware.validarNome,
  middleware.validarEmail,
  usuarioController.criarUsuario
);

router.patch("/:id",
  middleware.validarID,
  middleware.validarNome,
  middleware.validarEmail,
  usuarioController.atualizarParcialUsuario
);

router.delete("/:id",
  middleware.validarID,
  usuarioController.removerUsuario
);

module.exports = router;