import validarContato from './validacao.js';

const certo = {
  nome: 'Rafaela Lopes',
  telefone: '(11) 91234-5678',
  email: '',
  grupo: 'amigos',
  aniversario: null,
};

test('dados certos: nenhum problema', () => {
  expect(validarContato(certo)).toEqual([]);
});

test('nome vazio e telefone sem DDD: dois problemas, na ordem dos campos', () => {
  const dados = { ...certo, nome: '   ', telefone: '98765-4321' };
  expect(validarContato(dados)).toEqual([
    'Informe o nome',
    'O telefone precisa de 10 ou 11 dígitos, com o DDD',
  ]);
});

test('e-mail certo: nenhum problema', () => {
  const dados = { ...certo, email: 'rafaela@exemplo.com' };
  expect(validarContato(dados)).toEqual([]);
});

test('e-mail sem @: E-mail inválido', () => {
  const dados = { ...certo, email: 'rafaela.exemplo.com' };
  expect(validarContato(dados)).toEqual(['E-mail inválido']);
});

test('grupo que a agenda não aceita: vizinhos', () => {
  const dados = { ...certo, grupo: 'vizinhos' };
  expect(validarContato(dados)).toEqual(['Escolha família, amigos ou trabalho']);
});