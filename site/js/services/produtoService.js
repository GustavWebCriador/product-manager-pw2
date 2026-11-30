import { requisicao } from "./http.js";

export const produtoService = {
    listar: () => requisicao("/produtos"),
    buscar: (id) => requisicao(`/produtos/${id}`),
    criar: (dados) => requisicao("/produtos", { metodo: "POST", dados }),
    atualizar: (id, dados) => requisicao(`/produtos/${id}`, { metodo: "PUT", dados }),
    excluir: (id) => requisicao(`/produtos/${id}`, { metodo: "DELETE" })
};
