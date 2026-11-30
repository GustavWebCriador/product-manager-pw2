import { API_BASE_URL } from "../config/api.js";

/**
 * Cliente HTTP central: comunica o frontend com a API e padroniza erros.
 * Não manipula elementos HTML.
 */
export async function requisicao(caminho, { metodo = "GET", dados } = {}) {
    const opcoes = { method: metodo };

    if (dados !== undefined) {
        opcoes.headers = { "Content-Type": "application/json" };
        opcoes.body = JSON.stringify(dados);
    }

    let resposta;

    try {
        resposta = await fetch(`${API_BASE_URL}${caminho}`, opcoes);
    } catch (erro) {
        throw new Error("Não foi possível conectar à API. Confira se o backend está rodando na porta 3000.", { cause: erro });
    }

    // A API retorna JSON, mas DELETE pode ter resposta vazia em outras versões.
    const texto = await resposta.text();
    let resultado = null;

    if (texto) {
        try {
            resultado = JSON.parse(texto);
        } catch {
            throw new Error("A API retornou uma resposta fora do formato JSON.");
        }
    }

    if (!resposta.ok) {
        throw new Error(resultado?.mensagem || `Erro HTTP ${resposta.status}`);
    }

    return resultado;
}
