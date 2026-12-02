public class Regular extends Aluno{


    public Regular(String cpf, String nome, int idade, String matricula ) {
            super(cpf, nome, idade, matricula);
    }

    public void pagarMensalidade(){
    System.out.println(getNome() + " pagou a mensalidade.");
    
}

}
