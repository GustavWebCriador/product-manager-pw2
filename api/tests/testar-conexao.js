
const sequelize = require("../src/config/database");

async function testarConexao() {
    try {
        await sequelize.authenticate();

        console.log("Conexão com PostgreSQL realizada com sucesso!");

    } catch (error) {
        console.error("Erro ao conectar:", error.message);
        process.exitCode = 1;

    } finally {
        await sequelize.close();
    }
}

testarConexao();
