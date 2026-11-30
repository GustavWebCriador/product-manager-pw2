
require("dotenv").config();

const express = require("express");
const cors = require("cors");

// Importamos cada arquivo de rotas separado (um por módulo)
const produtoRoutes = require("./src/routes/produtoRoutes");
const categoriaRoutes = require("./src/routes/categoriaRoutes");
const fornecedorRoutes = require("./src/routes/fornecedorRoutes");

// ─── Criação do App Express ───────────────────────────────
const app = express();

const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rota de verificação
app.get("/api/health", (req, res) => {
    return res.status(200).json({
        mensagem: "API Product Manager funcionando!"
    });
});

// Rotas de produtos
app.use("/api/produtos", produtoRoutes);
app.use("/api/categorias", categoriaRoutes);
app.use("/api/fornecedores", fornecedorRoutes);

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
