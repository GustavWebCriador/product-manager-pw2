
const express = require("express");

const router = express.Router();

const produtoController = require("../controllers/produtoController");

// Listar todos os produtos
router.get("/", produtoController.index);

// Buscar um produto pelo ID
router.get("/:id", produtoController.show);

// Cadastrar produto
router.post("/", produtoController.store);

// Atualizar produto
router.put("/:id", produtoController.update);

// Excluir produto
router.delete("/:id", produtoController.destroy);

module.exports = router;

module.exports = router;
