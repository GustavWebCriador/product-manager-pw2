import { requisicao } from "./http.js";

export const categoriaService = {
    listar: () => requisicao("/categorias"),
    buscar: (id) => requisicao(`/categorias/${id}`),
    criar: (dados) => requisicao("/categorias", { metodo: "POST", dados }),
    atualizar: (id, dados) => requisicao(`/categorias/${id}`, { metodo: "PUT", dados }),
    excluir: (id) => requisicao(`/categorias/${id}`, { metodo: "DELETE" })
};
