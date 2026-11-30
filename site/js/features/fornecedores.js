import { fornecedorService } from "../services/fornecedorService.js";
import { preencherTabela } from "../components/tabela.js";
import { atualizarStatus, mostrarMensagem } from "../components/mensagem.js";

export async function carregarFornecedores() {
    atualizarStatus("status-fornecedores", "Carregando fornecedores...");

    try {
        const resposta = await fornecedorService.listar();
        const fornecedores = resposta?.fornecedores;
        if (!Array.isArray(fornecedores)) throw new Error("Resposta inválida da API de fornecedores.");

        preencherTabela("lista-fornecedores", fornecedores, [
            (fornecedor) => fornecedor.id,
            (fornecedor) => fornecedor.nome,
            (fornecedor) => fornecedor.email
        ]);

        document.getElementById("total-fornecedores").textContent = fornecedores.length;
        atualizarStatus("status-fornecedores", "");
    } catch (erro) {
        atualizarStatus("status-fornecedores", erro.message, true);
    }
}

export function iniciarFornecedores({ aposCadastro } = {}) {
    const formulario = document.getElementById("form-fornecedor");

    formulario.addEventListener("submit", async (evento) => {
        evento.preventDefault();
        const botao = formulario.querySelector('button[type="submit"]');

        const dados = {
            nome: document.getElementById("fornecedor-nome").value.trim(),
            email: document.getElementById("fornecedor-email").value.trim()
        };

        botao.disabled = true;
        mostrarMensagem("mensagem-fornecedor", "");

        try {
            await fornecedorService.criar(dados);
            formulario.reset();
            await carregarFornecedores();
            if (aposCadastro) await aposCadastro();
            mostrarMensagem("mensagem-fornecedor", "Fornecedor cadastrado com sucesso!");
        } catch (erro) {
            mostrarMensagem("mensagem-fornecedor", erro.message, "erro");
        } finally {
            botao.disabled = false;
        }
    });
}
