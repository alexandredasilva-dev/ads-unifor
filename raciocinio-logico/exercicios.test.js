const test = require('node:test');
const assert = require('node:assert/strict');
const ex = require('./exercicios');

test('média de três notas: 7 aprova, abaixo vai para a substitutiva', () => {
  assert.equal(ex.mediaTresNotas(8, 9, 4).media, 7);
  assert.match(ex.mediaTresNotas(7, 7, 7).resultado, /aprovado/);
  assert.match(ex.mediaTresNotas(6, 7, 7).resultado, /substitutiva/);
});

test('dirigir exige 18 anos e carteira', () => {
  assert.equal(ex.podeDirigir(18, true), true);
  assert.equal(ex.podeDirigir(17, true), false);
  assert.equal(ex.podeDirigir(30, false), false);
});

test('nível do jogador nos limites', () => {
  assert.equal(ex.nivelDoJogador(999), 'Iniciante');
  assert.equal(ex.nivelDoJogador(1000), 'Intermediário');
  assert.equal(ex.nivelDoJogador(4999), 'Intermediário');
  assert.equal(ex.nivelDoJogador(5000), 'Craque');
});

test('acesso precisa de login e permissão', () => {
  assert.match(ex.acessoAoSistema(true, true), /Bem-vindo/);
  assert.match(ex.acessoAoSistema(true, false), /não tem permissão/);
});

test('presença é avaliada antes da nota', () => {
  assert.equal(ex.situacaoComPresenca(74, 10), 'Reprovado por falta');
  assert.equal(ex.situacaoComPresenca(75, 7), 'Aprovado');
  assert.equal(ex.situacaoComPresenca(90, 5), 'Reprovado por nota');
});

test('dia da semana e dia inválido', () => {
  assert.equal(ex.diaDaSemana(0), 'Domingo');
  assert.equal(ex.diaDaSemana(6), 'Sábado');
  assert.equal(ex.diaDaSemana(10), 'Dia inválido');
});

test('contadores', () => {
  assert.deepEqual(ex.contarComWhile(3), [0, 1, 2, 3]);
  assert.deepEqual(ex.paresComFor(6), [0, 2, 4, 6]);
});

test('partes do número, inclusive negativo', () => {
  assert.deepEqual(ex.partesDoNumero(3.7), {
    inteira: 3, fracionaria: 0.7, paraBaixo: 3, paraCima: 4, arredondado: 4, duasCasas: '3.70',
  });
  assert.equal(ex.partesDoNumero(-2.5).inteira, -2);
  assert.equal(ex.partesDoNumero(-2.5).paraBaixo, -3);
});

test('potências e raízes', () => {
  assert.deepEqual(ex.potenciasERaizes(4), { quadrado: 16, cubo: 64, raizQuadrada: 2, raizCubica: Math.cbrt(4) });
  assert.equal(ex.potenciasERaizes(-8).raizQuadrada, null);
  assert.equal(ex.potenciasERaizes(-8).raizCubica, -2);
});

test('equação do 2º grau', () => {
  assert.deepEqual(ex.equacaoSegundoGrau(1, -5, 6), { delta: 1, x1: 3, x2: 2 });
  assert.deepEqual(ex.equacaoSegundoGrau(1, 2, 1), { delta: 0, x1: -1, x2: -1 });
  assert.match(ex.equacaoSegundoGrau(1, 0, 1).mensagem, /não há raízes reais/);
  assert.match(ex.equacaoSegundoGrau(0, 2, 1).mensagem, /não é do 2º grau/);
});
