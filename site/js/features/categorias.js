import { categoriaService } from "../services/categoriaService.js";
import { preencherTabela } from "../components/tabela.js";
import { atualizarStatus, mostrarMensagem } from "../components/mensagem.js";

export async function carregarCategorias() {
    atualizarStatus("status-categorias", "Carregando categorias...");

    try {
        const resposta = await categoriaService.listar();
        const categorias = resposta?.categorias;
        if (!Array.isArray(categorias)) throw new Error("Resposta inválida da API de categorias.");

        preencherTabela("lista-categorias", categorias, [
            (categoria) => categoria.id,
            (categoria) => categoria.nome,
            (categoria) => categoria.descricao
        ]);

        document.getElementById("total-categorias").textContent = categorias.length;
        atualizarStatus("status-categorias", "");
    } catch (erro) {
        atualizarStatus("status-categorias", erro.message, true);
    }
}

export function iniciarCategorias({ aposCadastro } = {}) {
    const formulario = document.getElementById("form-categoria");

    formulario.addEventListener("submit", async (evento) => {
        evento.preventDefault();
        const botao = formulario.querySelector('button[type="submit"]');

        const dados = {
            nome: document.getElementById("categoria-nome").value.trim(),
            descricao: document.getElementById("categoria-descricao").value.trim()
        };

        botao.disabled = true;
        mostrarMensagem("mensagem-categoria", "");

        try {
            await categoriaService.criar(dados);
            formulario.reset();
            await carregarCategorias();
            if (aposCadastro) await aposCadastro();
            mostrarMensagem("mensagem-categoria", "Categoria cadastrada com sucesso!");
        } catch (erro) {
            mostrarMensagem("mensagem-categoria", erro.message, "erro");
        } finally {
            botao.disabled = false;
        }
    });
}
