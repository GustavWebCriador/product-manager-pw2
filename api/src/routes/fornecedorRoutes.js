
const express = require("express");

const router = express.Router();

const fornecedorController = require("../controllers/fornecedorController");

// Listar fornecedores
router.get("/", fornecedorController.index);

// Cadastrar fornecedor
router.post("/", fornecedorController.store);

// Procurar por uma chave primária :id
router.get("/:id", fornecedorController.show);
//Altera pela chave primária :id
router.put("/:id", fornecedorController.update);
//deletar poor um id
router.delete("/:id", fornecedorController.destroy);

module.exports = router;
