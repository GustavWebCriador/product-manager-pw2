import { produtoService } from "../services/produtoService.js";
import { categoriaService } from "../services/categoriaService.js";
import { fornecedorService } from "../services/fornecedorService.js";
import { preencherTabela } from "../components/tabela.js";
import { preencherSelect } from "../components/select.js";
import { atualizarStatus, mostrarMensagem } from "../components/mensagem.js";

export async function carregarProdutos() {
    atualizarStatus("status-produtos", "Carregando produtos...");

    try {
        const resposta = await produtoService.listar();
        const produtos = resposta?.produtos;
        if (!Array.isArray(produtos)) throw new Error("Resposta inválida da API de produtos.");

        preencherTabela("lista-produtos", produtos, [
            (produto) => produto.id,
            (produto) => produto.nome,
            (produto) => produto.categoria?.nome ?? "Sem categoria",
            (produto) => produto.fornecedor?.nome ?? "Sem fornecedor",
            (produto) => produto.ativo === true ? "Ativo" : "Inativo"
        ]);

        document.getElementById("total-produtos").textContent = produtos.length;
        atualizarStatus("status-produtos", "");
    } catch (erro) {
        atualizarStatus("status-produtos", erro.message, true);
    }
}

export async function carregarOpcoesProduto() {
    try {
        const [respostaCategorias, respostaFornecedores] = await Promise.all([
            categoriaService.listar(),
            fornecedorService.listar()
        ]);

        const categorias = respostaCategorias?.categorias;
        const fornecedores = respostaFornecedores?.fornecedores;

        if (!Array.isArray(categorias) || !Array.isArray(fornecedores)) {
            throw new Error("Resposta inválida ao carregar opções de cadastro.");
        }

        preencherSelect("produto-categoria", categorias, "Selecione uma categoria");
        preencherSelect("produto-fornecedor", fornecedores, "Selecione um fornecedor");
    } catch (erro) {
        mostrarMensagem("mensagem-produto", erro.message, "erro");
    }
}

export function iniciarProdutos() {
    const formulario = document.getElementById("form-produto");

    formulario.addEventListener("submit", async (evento) => {
        evento.preventDefault();
        const botao = formulario.querySelector('button[type="submit"]');

        const dados = {
            nome: document.getElementById("produto-nome").value.trim(),
            descricao: document.getElementById("produto-descricao").value.trim(),
            ativo: document.getElementById("produto-ativo").checked,
            categoria_id: Number(document.getElementById("produto-categoria").value),
            fornecedor_id: Number(document.getElementById("produto-fornecedor").value)
        };

        botao.disabled = true;
        mostrarMensagem("mensagem-produto", "");

        try {
            await produtoService.criar(dados);
            formulario.reset();
            await carregarProdutos();
            mostrarMensagem("mensagem-produto", "Produto cadastrado com sucesso!");
        } catch (erro) {
            mostrarMensagem("mensagem-produto", erro.message, "erro");
        } finally {
            botao.disabled = false;
        }
    });
}
