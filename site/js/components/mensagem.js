export function mostrarMensagem(id, texto, tipo = "sucesso") {
    const elemento = document.getElementById(id);
    elemento.textContent = texto;
    elemento.className = "mensagem";
    if (texto) elemento.classList.add(tipo);
}

export function atualizarStatus(id, texto, erro = false) {
    const elemento = document.getElementById(id);
    elemento.textContent = texto;
    elemento.classList.toggle("erro", erro);
}
