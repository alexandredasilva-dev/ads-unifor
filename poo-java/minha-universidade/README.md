# Minha Universidade — POO em Java

Projeto da disciplina **Programação Orientada a Objetos**: modelo simples de uma universidade.

```
Pessoa (abstrata: cpf, nome, idade, fazerAniversario)
├── Aluno (matrícula, pagarMensalidade)
│   ├── Regular   → paga a mensalidade cheia
│   └── Bolsista  → paga com desconto (sobrescreve pagarMensalidade)
├── Professor (centro, darAula)
└── Visitante
Disciplina (código, nome, semestre)
```

## Conceitos praticados

- **Encapsulamento**: atributos `private` com getters e setters
- **Herança**: `Aluno`, `Professor` e `Visitante` herdam de `Pessoa`; `Regular` e `Bolsista` de `Aluno`
- **Classe abstrata**: `Pessoa` não pode ser instanciada sozinha
- **Polimorfismo**: uma lista de `Aluno` chama `pagarMensalidade()` e cada subclasse responde do seu jeito

## Como rodar

JDK 17 ou mais novo:

```bash
javac -encoding UTF-8 -d bin src/*.java
java -cp bin Main
```
