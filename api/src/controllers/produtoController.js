
const {
    Produto,
    Categoria,
    Fornecedor
} = require("../models");

// Relacionamentos utilizados nas consultas
const relacionamentos = [
    {
        model: Categoria,
        as: "categoria",
        attributes: ["id", "nome"]
    },
    {
        model: Fornecedor,
        as: "fornecedor",
        attributes: ["id", "nome", "email"]
    }
];

// Validação dos dados enviados pelo cliente
function validarProduto(body) {
    const {
        nome,
        descricao,
        ativo,
        categoria_id,
        fornecedor_id
    } = body || {};

    if (
        typeof nome !== "string" ||
        !nome.trim() ||
        nome.trim().length > 255
    ) {
        return {
            erro: "Informe um nome com até 255 caracteres."
        };
    }

    if (
        descricao != null &&
        typeof descricao !== "string"
    ) {
        return {
            erro: "A descrição deve ser um texto."
        };
    }

    if (typeof ativo !== "boolean") {
        return {
            erro: "O campo ativo deve ser true ou false."
        };
    }

    if (
        !Number.isInteger(categoria_id) ||
        categoria_id <= 0 ||
        !Number.isInteger(fornecedor_id) ||
        fornecedor_id <= 0
    ) {
        return {
            erro: "Informe IDs válidos de categoria e fornecedor."
        };
    }

    return {
        dados: {
            nome: nome.trim(),
            descricao: descricao ?? null,
            ativo,
            categoria_id,
            fornecedor_id
        }
    };
}

// Verifica se os registros relacionados existem
async function verificarRelacionamentos(dados) {
    const [categoria, fornecedor] = await Promise.all([
        Categoria.findByPk(dados.categoria_id),
        Fornecedor.findByPk(dados.fornecedor_id)
    ]);

    if (!categoria) {
        return "A categoria informada não existe.";
    }

    if (!fornecedor) {
        return "O fornecedor informado não existe.";
    }

    return null;
}

const produtoController = {

    // GET /api/produtos
    index: async (req, res) => {
        try {
            const produtos = await Produto.findAll({
                include: relacionamentos,
                order: [["id", "ASC"]]
            });

            return res.status(200).json({
                mensagem: "Produtos encontrados com sucesso!",
                produtos
            });

        } catch (error) {
            console.error("Erro ao listar produtos:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao listar produtos."
            });
        }
    },

    // GET /api/produtos/:id
    show: async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const produto = await Produto.findByPk(id, {
                include: relacionamentos
            });

            if (!produto) {
                return res.status(404).json({
                    mensagem: "Produto não encontrado."
                });
            }

            return res.status(200).json({ produto });

        } catch (error) {
            console.error("Erro ao buscar produto:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao buscar produto."
            });
        }
    },

    // POST /api/produtos
    store: async (req, res) => {
        try {
            const { dados, erro } = validarProduto(req.body);

            if (erro) {
                return res.status(400).json({
                    mensagem: erro
                });
            }

            const erroRelacionamento =
                await verificarRelacionamentos(dados);

            if (erroRelacionamento) {
                return res.status(400).json({
                    mensagem: erroRelacionamento
                });
            }

            const novoProduto = await Produto.create(dados);

            return res.status(201).json({
                mensagem: "Produto cadastrado com sucesso!",
                produto: novoProduto
            });

        } catch (error) {
            if (
                error.name === "SequelizeValidationError" ||
                error.name === "SequelizeForeignKeyConstraintError"
            ) {
                return res.status(400).json({
                    mensagem: "Dados inválidos para o produto."
                });
            }

            console.error("Erro ao cadastrar produto:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao cadastrar produto."
            });
        }
    },

    // PUT /api/produtos/:id
    update: async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const { dados, erro } = validarProduto(req.body);

            if (erro) {
                return res.status(400).json({
                    mensagem: erro
                });
            }

            const produto = await Produto.findByPk(id);

            if (!produto) {
                return res.status(404).json({
                    mensagem: "Produto não encontrado."
                });
            }

            const erroRelacionamento =
                await verificarRelacionamentos(dados);

            if (erroRelacionamento) {
                return res.status(400).json({
                    mensagem: erroRelacionamento
                });
            }

            await produto.update(dados);

            return res.status(200).json({
                mensagem: "Produto atualizado com sucesso!",
                produto
            });

        } catch (error) {
            if (
                error.name === "SequelizeValidationError" ||
                error.name === "SequelizeForeignKeyConstraintError"
            ) {
                return res.status(400).json({
                    mensagem: "Dados inválidos para o produto."
                });
            }

            console.error("Erro ao atualizar produto:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao atualizar produto."
            });
        }
    },

    // DELETE /api/produtos/:id
    destroy: async (req, res) => {
        try {
            const id = Number(req.params.id);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    mensagem: "ID inválido."
                });
            }

            const produto = await Produto.findByPk(id);

            if (!produto) {
                return res.status(404).json({
                    mensagem: "Produto não encontrado."
                });
            }

            await produto.destroy();

            return res.status(200).json({
                mensagem: "Produto excluído com sucesso!"
            });

        } catch (error) {
            console.error("Erro ao excluir produto:", error);

            return res.status(500).json({
                mensagem: "Erro interno ao excluir produto."
            });
        }
    }
};

module.exports = produtoController;
