const {
    sequelize,
    Categoria,
    Fornecedor,
    Produto
} = require("../src/models");

console.log("Models registrados:");

console.log(Object.keys(sequelize.models));

console.log("\nRelacionamentos de Produto:");

console.log(Object.keys(Produto.associations));

console.log("\nRelacionamentos de Categoria:");

console.log(Object.keys(Categoria.associations));

console.log("\nRelacionamentos de Fornecedor:");

console.log(Object.keys(Fornecedor.associations));
