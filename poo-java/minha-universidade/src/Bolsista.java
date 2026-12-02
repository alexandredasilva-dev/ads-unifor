public class Bolsista extends Aluno{
    

    public Bolsista(String cpf, String nome, int idade, String matricula) {
            super(cpf, nome, idade, matricula);
    }

    public void pagarMensalidade(){
    System.out.println(getNome() + " pagou a mensalidade com desconto.");
}

}
