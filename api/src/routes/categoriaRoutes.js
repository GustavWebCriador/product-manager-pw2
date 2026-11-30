
const express = require("express");

const router = express.Router();

const categoriaController = require("../controllers/categoriaController");

// Listar todas as categorias
router.get("/", categoriaController.index);

//Criar uma nova categoria
router.post("/", categoriaController.store);

//Puxar apenas um unico id na pesquisa
router.get("/:id", categoriaController.show);

//Atualiza todo o conteudo/Atualizar categoria
router.put("/:id", categoriaController.update);

//deleta o arquivo por um id 
router.delete("/:id", categoriaController.destroy);

module.exports = router;
