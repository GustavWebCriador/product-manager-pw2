
const { Categoria } = require("../models");

const categoriaController = {

    //GET //api/categoria
    index: async (req, res) => {
        try {
            const categorias = await Categoria.findAll();

            return res.status(200).json({
                mensagem: "Categorias encontradas!",
                categorias: categorias
            });

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                mensagem: "Erro ao buscar categorias."
            });
        }
    },

    // POST /api/categorias
    store: async (req, res) => {
        try {
            const { nome, descricao } = req.body;

            if (typeof nome !== "string" || !nome.trim()) {
                return res.status(400).json({
                    mensagem: "O nome da categoria é obrigatório."
                });
            }

            if (
                descricao !== undefined &&
                descricao !== null &&
                typeof descricao !== "string"
            ) {
                return res.status(400).json({
                    mensagem: "A descrição deve ser um texto."
                });
            }
            //cria a categoria
            const novaCategoria = await Categoria.create({
                nome: nome.trim(),
                descricao: descricao ?? null
            });

            return res.status(201).json({
                mensagem: "Categoria cadastrada com sucesso!",
                categoria: novaCategoria
            });

        } catch (error) {
            if (error.name === "SequelizeUniqueConstraintError") {
                return res.status(400).json({
                    mensagem: "Já existe uma categoria com esse nome."
                });
            }

            if (error.name === "SequelizeValidationError") {
                return res.status(400).json({
                    mensagem: "Dados inválidos para a categoria."
                });
            }

            console.error("Erro ao cadastrar categoria:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao cadastrar categoria."
            });
        }
    },

    // GET /api/categorias/:id puxa por um único registro
    show: async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const categoria = await Categoria.findByPk(id);

            if (!categoria) {
                return res.status(404).json({
                    mensagem: "Categoria não encontrada."
                });
            }

            return res.status(200).json({
                categoria: categoria
            });

        } catch (error) {
            console.error("Erro ao buscar categoria:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao buscar categoria."
            });
        }
    }, 

    // PUT /api/categorias/:id / faz atualização de todo o conteúdo 
    update: async (req, res) => {
        try {
            const id = Number(req.params.id);
            const { nome, descricao } = req.body;

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            if (typeof nome !== "string" || !nome.trim()) {
                return res.status(400).json({
                    mensagem: "O nome da categoria é obrigatório."
                });
            }

            if (
                descricao !== undefined &&
                descricao !== null &&
                typeof descricao !== "string"
            ) {
                return res.status(400).json({
                    mensagem: "A descrição deve ser um texto."
                });
            }

            const categoria = await Categoria.findByPk(id);

            if (!categoria) {
                return res.status(404).json({
                    mensagem: "Categoria não encontrada."
                });
            }

            await categoria.update({
                nome: nome.trim(),
                descricao: descricao ?? null
            });

            return res.status(200).json({
                mensagem: "Categoria atualizada com sucesso!",
                categoria: categoria
            });

        } catch (error) {
            if (error.name === "SequelizeUniqueConstraintError") {
                return res.status(400).json({
                    mensagem: "Já existe uma categoria com esse nome."
                });
            }

            if (error.name === "SequelizeValidationError") {
                return res.status(400).json({
                    mensagem: "Dados inválidos para a categoria."
                });
            }

            console.error("Erro ao atualizar categoria:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao atualizar categoria."
            });
        }
    },
    
    // DELETE /api/categorias/:id
    destroy: async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const categoria = await Categoria.findByPk(id);

            if (!categoria) {
                return res.status(404).json({
                    mensagem: "Categoria não encontrada."
                });
            }

            await categoria.destroy();

            return res.status(200).json({
                mensagem: "Categoria excluída com sucesso!"
            });

        } catch (error) {
            if (error.name === "SequelizeForeignKeyConstraintError") {
                return res.status(400).json({
                    mensagem: "Não é possível excluir uma categoria com produtos vinculados."
                });
            }

            console.error("Erro ao excluir categoria:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao excluir categoria."
            });
        }
    }





};

module.exports = categoriaController;
