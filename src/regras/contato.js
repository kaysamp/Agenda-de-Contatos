// Etapa 1 (E13): a ficha de um contato.
import { NOMES_DOS_GRUPOS } from './grupos.js';

export function criarContato(id, dados) {
  return {
    id: id,
    nome: dados.nome.trim(),
    telefone: dados.telefone.trim(),
    email: dados.email.trim(),
    grupo: dados.grupo,
    aniversario: dados.aniversario.trim(),
    favorito: false
  };
}

export function descreverContato(contato) {
 const grupo = NOME_DOS_GRUPOS[contato.grupo];
 return `${contato.nome}, ${contato.telefone}, ${grupo}`
}
export function formatarAniversario(contato) {
 if (contato.aniversario === null) {
  return 'sem data'
 } else {
   const dia= string(contato.aniversario.dia).padstart(2, 0)
   const mes= string(contato.aniversario.mes).padstart(2, 0)
   return `${dia}\\${mes}`
}
}
