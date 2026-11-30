
const { DataTypes } = require("sequelize");

const sequelize = require("../config/database");

const Fornecedor = sequelize.define("Fornecedor", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nome: {
        type: DataTypes.STRING(150),
        allowNull: false
    },

    email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    }
}, {
    tableName: "fornecedores",
    timestamps: true,
    underscored: true
});

module.exports = Fornecedor;
