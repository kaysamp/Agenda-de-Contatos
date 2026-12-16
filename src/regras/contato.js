// Etapa 1 (E13): a ficha de um contato.
//
// Aqui entram, com export:
//   criarContato(id, dados)       a ficha nova, com os textos limpos e favorito: false
//   descreverContato(contato)     'Mariana Souza, (11) 98765-4321, Amigos'
//   formatarAniversario(contato)  '30/10', ou 'sem data'
//
// O que cada uma recebe e devolve, com exemplos, está no enunciado do Projeto 2.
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
const NOME_DOS_GRUPOS = {
    familia: "familia",
    amigos: "amigos",
    trabalho: "trabalho"
 }
export function descreverContato(contato) {
 const grupo = NOME_DOS_GRUPOS[contato.grupo];
 return console.log(`${contato.nome}, ${contato.telefone}, ${grupo}`)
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

