import { criarContato, descreverContato } from "./contato.js";

const dados = {
    'nome': '  Mariana Souza',
    'telefone': '(11) 91234-5678',
    'email': '',
    'grupo': 'amigos',
    'aniversario': {dia: 2, mes: 9}
}

test('criarContato monta a ficha, sem os espaços das pontas', () => {
  expect(criarContato(1, dados)).toEqual({
    id: 1,
    nome: 'Mariana Souza',
    telefone: '(11) 91234-5678',
    email: '',
    grupo: 'amigos',
    aniversario: { dia: 2, mes: 9 },
    favorito: false,
  });
});
test('criarContato guarda o aniversário, uma ficha dentro da ficha', () => {
  const contato = criarContato(1, dados);
  expect(contato.aniversario.dia).toBe(2);
  expect(contato.aniversario.mes).toBe(9);
});