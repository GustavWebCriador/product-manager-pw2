import { iniciarCategorias, carregarCategorias } from "./features/categorias.js";
import { iniciarFornecedores, carregarFornecedores } from "./features/fornecedores.js";
import { iniciarProdutos, carregarProdutos, carregarOpcoesProduto } from "./features/produtos.js";

// Ponto de entrada: conecta módulos e inicializa os eventos apenas uma vez.
iniciarCategorias({ aposCadastro: carregarOpcoesProduto });
iniciarFornecedores({ aposCadastro: carregarOpcoesProduto });
iniciarProdutos();

async function atualizarPagina() {
    await Promise.all([
        carregarCategorias(),
        carregarFornecedores(),
        carregarProdutos(),
        carregarOpcoesProduto()
    ]);
}

document.getElementById("btn-atualizar")
    .addEventListener("click", atualizarPagina);

atualizarPagina();
