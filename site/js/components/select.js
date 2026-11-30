export function preencherSelect(id, registros, placeholder) {
    const select = document.getElementById(id);
    const valorAnterior = select.value;
    select.replaceChildren();

    const primeiraOpcao = document.createElement("option");
    primeiraOpcao.value = "";
    primeiraOpcao.textContent = placeholder;
    select.appendChild(primeiraOpcao);

    for (const registro of registros) {
        const opcao = document.createElement("option");
        opcao.value = String(registro.id);
        opcao.textContent = registro.nome;
        select.appendChild(opcao);
    }

    // Mantém a escolha do usuário se ainda existir no banco.
    select.value = registros.some((item) => String(item.id) === valorAnterior)
        ? valorAnterior
        : "";
}
