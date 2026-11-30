//npx sequelize-cli migration:generate --name create-produtos
"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("produtos", {
            id: {
                type: Sequelize.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },

            nome: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            descricao: {
                type: Sequelize.TEXT,
                allowNull: true
            },

            ativo: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: true
            },

            categoria_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "categorias",
                    key: "id"
                },
                onUpdate: "CASCADE",
                onDelete: "RESTRICT"
            },

            fornecedor_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: "fornecedores",
                    key: "id"
                },
                onUpdate: "CASCADE",
                onDelete: "RESTRICT"
            },

            created_at: {
                type: Sequelize.DATE,
                allowNull: false
            },

            updated_at: {
                type: Sequelize.DATE,
                allowNull: false
            }
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable("produtos");
    }
};
