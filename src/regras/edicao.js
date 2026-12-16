// Etapa 3 (E15): mudanças na agenda, sem rasurar o original.
import { criarContato } from "./contato.js";

export function proximoId(contatos) {
  let maior = 0;
  for (const contato of contatos) {
    if (contato.id > maior) {
      maior = contato.id;
    }
  }
  return maior + 1;
}
export function adicionarContato(contatos, dados) {
  const novo = criarContato(proximoId(contatos), dados);
  return [...contatos, novo];
}
export function removerContato(contatos, id) {
  return contatos.filter((contato) => contato.id !== id);
}
export function editarContato(contatos, id, mudancas) {
  return contatos.map((contato) => {
    if (contato.id === id) {
      return { ...contato, ...mudancas };
    }
    return contato;
  });
}
