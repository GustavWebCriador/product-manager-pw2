
const { Fornecedor } = require("../models");

const fornecedorController = {

    // GET /api/fornecedores
    index: async (req, res) => {
        try {
            const fornecedores = await Fornecedor.findAll({
                order: [["id", "ASC"]]
            });

            return res.status(200).json({
                mensagem: "Fornecedores encontrados com sucesso!",
                fornecedores: fornecedores
            });

        } catch (error) {
            console.error("Erro ao listar fornecedores:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao buscar fornecedores."
            });
        }
    },

    // POST /api/fornecedores
    store: async (req, res) => {
        try {
            // Logs temporários para identificar os dados recebidos
            console.log("BODY RECEBIDO:", req.body);
            console.log("CONTENT-TYPE:", req.headers["content-type"]);

            const { nome, email } = req.body;

            console.log("Nome:", nome);
            console.log("Email:", email);

            if (
                typeof nome !== "string" || !nome.trim() ||
                typeof email !== "string" || !email.trim()
            ) {
                return res.status(400).json({
                    mensagem: "Nome e e-mail são obrigatórios."
                });
            }

            if (
                nome.trim().length > 150 ||
                email.trim().length > 150
            ) {
                return res.status(400).json({
                    mensagem: "Nome e e-mail devem ter até 150 caracteres."
                });
            }

            const novoFornecedor = await Fornecedor.create({
                nome: nome.trim(),
                email: email.trim().toLowerCase()
            });

            return res.status(201).json({
                mensagem: "Fornecedor cadastrado com sucesso!",
                fornecedor: novoFornecedor
            });

        } catch (error) {
            if (error.name === "SequelizeUniqueConstraintError") {
                return res.status(400).json({
                    mensagem: "Já existe um fornecedor com esse e-mail."
                });
            }

            if (error.name === "SequelizeValidationError") {
                return res.status(400).json({
                    mensagem: "Informe um e-mail válido."
                });
            }

            console.error("Erro ao cadastrar fornecedor:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao cadastrar fornecedor."
            });
        }
    },

    // GET /api/fornecedores/:id
    show: async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const fornecedor = await Fornecedor.findByPk(id);

            if (!fornecedor) {
                return res.status(404).json({
                    mensagem: "Fornecedor não encontrado."
                });
            }

            return res.status(200).json({
                fornecedor: fornecedor
            });

        } catch (error) {
            console.error("Erro ao buscar fornecedor:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao buscar fornecedor."
            });
        }
    },

    // PUT /api/fornecedores/:id
    update: async (req, res) => {
        try {
            const id = Number(req.params.id);
            const { nome, email } = req.body;

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            if (
                typeof nome !== "string" || !nome.trim() ||
                typeof email !== "string" || !email.trim()
            ) {
                return res.status(400).json({
                    mensagem: "Nome e e-mail são obrigatórios."
                });
            }

            if (
                nome.trim().length > 150 ||
                email.trim().length > 150
            ) {
                return res.status(400).json({
                    mensagem: "Nome e e-mail devem ter até 150 caracteres."
                });
            }

            const fornecedor = await Fornecedor.findByPk(id);

            if (!fornecedor) {
                return res.status(404).json({
                    mensagem: "Fornecedor não encontrado."
                });
            }

            await fornecedor.update({
                nome: nome.trim(),
                email: email.trim().toLowerCase()
            });

            return res.status(200).json({
                mensagem: "Fornecedor atualizado com sucesso!",
                fornecedor: fornecedor
            });

        } catch (error) {
            if (error.name === "SequelizeUniqueConstraintError") {
                return res.status(400).json({
                    mensagem: "Este e-mail já está cadastrado."
                });
            }

            if (error.name === "SequelizeValidationError") {
                return res.status(400).json({
                    mensagem: "Dados inválidos para o fornecedor."
                });
            }

            console.error("Erro ao atualizar fornecedor:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao atualizar fornecedor."
            });
        }
    },

    // DELETE /api/fornecedores/:id
    destroy: async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const fornecedor = await Fornecedor.findByPk(id);

            if (!fornecedor) {
                return res.status(404).json({
                    mensagem: "Fornecedor não encontrado."
                });
            }

            await fornecedor.destroy();

            return res.status(200).json({
                mensagem: "Fornecedor excluído com sucesso!"
            });

        } catch (error) {
            if (error.name === "SequelizeForeignKeyConstraintError") {
                return res.status(400).json({
                    mensagem: "Não é possível excluir um fornecedor com produtos vinculados."
                });
            }

            console.error("Erro ao excluir fornecedor:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao excluir fornecedor."
            });
        }
    }



};

module.exports = fornecedorController;
