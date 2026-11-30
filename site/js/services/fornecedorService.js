import { requisicao } from "./http.js";

export const fornecedorService = {
    listar: () => requisicao("/fornecedores"),
    buscar: (id) => requisicao(`/fornecedores/${id}`),
    criar: (dados) => requisicao("/fornecedores", { metodo: "POST", dados }),
    atualizar: (id, dados) => requisicao(`/fornecedores/${id}`, { metodo: "PUT", dados }),
    excluir: (id) => requisicao(`/fornecedores/${id}`, { metodo: "DELETE" })
};
