import java.util.List;

public class Main {
    public static void main(String[] args) {

        Regular alunoRegular = new Regular("111", "Alex", 33, "2025001");
        Bolsista alunoBolsista = new Bolsista("222", "Carlos", 25, "2025002");
        Professor professor = new Professor("333", "Marina", 41, "CCT");
        Visitante visitante = new Visitante("444", "João", 19);
        Disciplina poo = new Disciplina("POO-01", "Programação Orientada a Objetos", 2);

        System.out.println("=== Teste Aluno Regular ===");
        System.out.println(alunoRegular.getNome());
        System.out.println(alunoRegular.getMatricula());
        alunoRegular.pagarMensalidade();

        System.out.println();

        System.out.println("=== Teste Aluno Bolsista ===");
        System.out.println(alunoBolsista.getNome());
        System.out.println(alunoBolsista.getMatricula());
        alunoBolsista.pagarMensalidade();

        System.out.println();

        // Polimorfismo: a mesma chamada, comportamento de cada subclasse.
        System.out.println("=== Mensalidades (polimorfismo) ===");
        List<Aluno> alunos = List.of(alunoRegular, alunoBolsista);
        for (Aluno aluno : alunos) {
            aluno.pagarMensalidade();
        }

        System.out.println();

        System.out.println("=== Professor e disciplina ===");
        System.out.println(professor.getNome() + " (centro " + professor.getCentro() + ") leciona "
                + poo.getNome() + " [" + poo.getCodigo() + "], " + poo.getSemestre() + "º semestre.");
        professor.darAula();

        System.out.println();

        // Herança: todos são Pessoa e herdam fazerAniversario().
        System.out.println("=== Aniversários (herança) ===");
        List<Pessoa> pessoas = List.of(alunoRegular, professor, visitante);
        for (Pessoa pessoa : pessoas) {
            pessoa.fazerAniversario();
        }
    }
}
