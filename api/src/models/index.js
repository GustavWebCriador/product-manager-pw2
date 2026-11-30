
const sequelize = require("../config/database");

const Categoria = require("./Categoria");
const Fornecedor = require("./Fornecedor");
const Produto = require("./Produto");

// Uma categoria possui muitos produtos
Categoria.hasMany(Produto, {
    foreignKey: "categoria_id",
    as: "produtos",
    onDelete: "RESTRICT"
});

// Um produto pertence a uma categoria
Produto.belongsTo(Categoria, {
    foreignKey: "categoria_id",
    as: "categoria",
    onDelete: "RESTRICT"
});

// Um fornecedor possui muitos produtos
Fornecedor.hasMany(Produto, {
    foreignKey: "fornecedor_id",
    as: "produtos",
    onDelete: "RESTRICT"
});

// Um produto pertence a um fornecedor
Produto.belongsTo(Fornecedor, {
    foreignKey: "fornecedor_id",
    as: "fornecedor",
    onDelete: "RESTRICT"
});

module.exports = {
    sequelize,
    Categoria,
    Fornecedor,
    Produto
};
