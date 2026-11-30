
const { DataTypes } = require("sequelize");

const sequelize = require("../config/database");

const Produto = sequelize.define("Produto", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nome: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    descricao: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    ativo: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    },

    categoria_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    fornecedor_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: "produtos",
    timestamps: true,
    underscored: true
});

module.exports = Produto;
