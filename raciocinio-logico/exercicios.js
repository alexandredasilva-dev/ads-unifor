// Exercícios de Raciocínio Lógico e Algoritmos (RLA), 1º semestre de ADS.
// Cada exercício é uma função pura (recebe valores, devolve o resultado),
// para poder ser testado; a parte de perguntar e mostrar fica em main.js.

// 1. Média de três notas: 7 ou mais aprova; abaixo disso, vai para a substitutiva.
function mediaTresNotas(n1, n2, n3) {
  const media = (n1 + n2 + n3) / 3;
  return { media, resultado: media >= 7 ? 'Parabéns, aprovado!' : 'Vai para a substitutiva.' };
}

// 2. Pode dirigir? Precisa ter 18 anos ou mais E carteira de motorista.
function podeDirigir(idade, possuiCnh) {
  return idade >= 18 && possuiCnh;
}

// 3. Nível do jogador pela pontuação.
function nivelDoJogador(pontuacao) {
  if (pontuacao < 1000) return 'Iniciante';
  if (pontuacao < 5000) return 'Intermediário';
  return 'Craque';
}

// 4. Acesso ao sistema: precisa estar logado E ter permissão.
function acessoAoSistema(estaLogado, possuiPermissao) {
  return estaLogado && possuiPermissao ? 'Bem-vindo ao sistema.' : 'Você não tem permissão.';
}

// 5. Aprovação com presença: primeiro a frequência (75%), depois a média (7).
function situacaoComPresenca(presenca, media) {
  if (presenca < 75) return 'Reprovado por falta';
  return media >= 7 ? 'Aprovado' : 'Reprovado por nota';
}

// 6. Dia da semana com switch (0 = domingo ... 6 = sábado).
function diaDaSemana(numero) {
  switch (numero) {
    case 0: return 'Domingo';
    case 1: return 'Segunda-feira';
    case 2: return 'Terça-feira';
    case 3: return 'Quarta-feira';
    case 4: return 'Quinta-feira';
    case 5: return 'Sexta-feira';
    case 6: return 'Sábado';
    default: return 'Dia inválido';
  }
}

// 7. Contadores: com while (de 1 em 1) e com for (de 2 em 2).
function contarComWhile(limite) {
  const valores = [];
  let contador = 0;
  while (contador <= limite) {
    valores.push(contador);
    contador++;
  }
  return valores;
}

function paresComFor(limite) {
  const valores = [];
  for (let contador = 0; contador <= limite; contador += 2) valores.push(contador);
  return valores;
}

// 8. Partes de um número e arredondamentos.
function partesDoNumero(n) {
  return {
    inteira: Math.trunc(n),
    fracionaria: Number((n - Math.trunc(n)).toFixed(10)),
    paraBaixo: Math.floor(n),
    paraCima: Math.ceil(n),
    arredondado: Math.round(n),
    duasCasas: n.toFixed(2),
  };
}

// 9. Potências e raízes.
function potenciasERaizes(n) {
  return {
    quadrado: n ** 2,
    cubo: n ** 3,
    raizQuadrada: n >= 0 ? Math.sqrt(n) : null, // não existe raiz quadrada real de negativo
    raizCubica: Math.cbrt(n),
  };
}

// 10. Equação do 2º grau (ax² + bx + c = 0) pela fórmula de Bhaskara.
function equacaoSegundoGrau(a, b, c) {
  if (a === 0) return { mensagem: 'Com a = 0 a equação não é do 2º grau.' };
  const delta = b ** 2 - 4 * a * c;
  if (delta < 0) return { delta, mensagem: 'Delta negativo: não há raízes reais.' };
  const x1 = (-b + Math.sqrt(delta)) / (2 * a);
  const x2 = (-b - Math.sqrt(delta)) / (2 * a);
  return { delta, x1, x2 };
}

module.exports = {
  mediaTresNotas,
  podeDirigir,
  nivelDoJogador,
  acessoAoSistema,
  situacaoComPresenca,
  diaDaSemana,
  contarComWhile,
  paresComFor,
  partesDoNumero,
  potenciasERaizes,
  equacaoSegundoGrau,
};
