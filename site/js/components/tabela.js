/** Insere dados nas tabelas de forma segura, sem montar HTML por concatenação. */
export function preencherTabela(id, registros, colunas) {
    const corpo = document.getElementById(id);
    corpo.replaceChildren();

    if (registros.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");
        celula.colSpan = colunas.length;
        celula.textContent = "Nenhum registro encontrado.";
        linha.appendChild(celula);
        corpo.appendChild(linha);
        return;
    }

    for (const registro of registros) {
        const linha = document.createElement("tr");

        for (const obterValor of colunas) {
            const celula = document.createElement("td");
            const valor = obterValor(registro);
            celula.textContent = String(valor ?? "—");
            linha.appendChild(celula);
        }

        corpo.appendChild(linha);
    }
}
