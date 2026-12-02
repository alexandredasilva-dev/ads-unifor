// Menu para rodar os exercícios no terminal.
// Uso: npm start

const prompt = require('prompt-sync')({ sigint: true });
const ex = require('./exercicios');

function lerNumero(pergunta) {
  for (;;) {
    const texto = String(prompt(pergunta) ?? '').trim().replace(',', '.');
    const n = Number(texto);
    if (texto !== '' && Number.isFinite(n)) return n;
    console.log('  Digite um número.');
  }
}

function lerSimNao(pergunta) {
  for (;;) {
    const r = String(prompt(`${pergunta} (s/n) `) ?? '').trim().toLowerCase();
    if (r === 's' || r === 'n') return r === 's';
    console.log('  Responda s ou n.');
  }
}

const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

const exercicios = [
  ['Média de três notas', () => {
    const r = ex.mediaTresNotas(lerNumero('Nota 1: '), lerNumero('Nota 2: '), lerNumero('Nota 3: '));
    console.log(`Média ${fmt(r.media)}. ${r.resultado}`);
  }],
  ['Pode dirigir?', () => {
    const pode = ex.podeDirigir(lerNumero('Idade: '), lerSimNao('Tem carteira de motorista?'));
    console.log(pode ? 'Você pode dirigir.' : 'Você não pode dirigir.');
  }],
  ['Nível do jogador', () => console.log(ex.nivelDoJogador(lerNumero('Pontuação: ')))],
  ['Acesso ao sistema', () => console.log(ex.acessoAoSistema(lerSimNao('Está logado?'), lerSimNao('Tem permissão?')))],
  ['Aprovação com presença', () => console.log(ex.situacaoComPresenca(lerNumero('Presença (%): '), lerNumero('Média: ')))],
  ['Dia da semana', () => console.log(ex.diaDaSemana(lerNumero('Número do dia (0 a 6): ')))],
  ['Contadores', () => {
    console.log('while, de 0 a 10:', ex.contarComWhile(10).join(' '));
    console.log('for, pares de 0 a 20:', ex.paresComFor(20).join(' '));
  }],
  ['Partes de um número', () => {
    const p = ex.partesDoNumero(lerNumero('Número: '));
    console.log(`Inteira: ${p.inteira} | Fracionária: ${p.fracionaria} | Para baixo: ${p.paraBaixo} | Para cima: ${p.paraCima} | Arredondado: ${p.arredondado} | Duas casas: ${p.duasCasas}`);
  }],
  ['Potências e raízes', () => {
    const r = ex.potenciasERaizes(lerNumero('Número: '));
    const raiz = r.raizQuadrada === null ? 'não existe (número negativo)' : r.raizQuadrada.toFixed(3);
    console.log(`Quadrado: ${r.quadrado} | Cubo: ${r.cubo} | Raiz quadrada: ${raiz} | Raiz cúbica: ${r.raizCubica.toFixed(3)}`);
  }],
  ['Equação do 2º grau', () => {
    const r = ex.equacaoSegundoGrau(lerNumero('a: '), lerNumero('b: '), lerNumero('c: '));
    console.log(r.mensagem ?? `Delta = ${fmt(r.delta)} | x1 = ${r.x1.toFixed(2)} | x2 = ${r.x2.toFixed(2)}`);
  }],
];

for (;;) {
  console.log('\nExercícios de RLA');
  exercicios.forEach(([nome], i) => console.log(`${i + 1}. ${nome}`));
  console.log('0. Sair');
  const opcao = lerNumero('Escolha: ');
  if (opcao === 0) break;
  const escolhido = exercicios[opcao - 1];
  if (!escolhido) {
    console.log('  Opção inválida.');
    continue;
  }
  escolhido[1]();
}
