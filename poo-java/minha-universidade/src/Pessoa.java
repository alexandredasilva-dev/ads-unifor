public abstract class Pessoa {
    
    //Atributos
    private String cpf;
    private String nome;
    private int idade;

    //Constructor 
    public Pessoa(String cpf , String nome, int idade){
            this.cpf = cpf;
            this.nome = nome;
            this.idade = idade;
    }
    // Getts and Setts
    public String getCpf() {
        return cpf;
    }
    public void setCpf(String cpf) {
        this.cpf = cpf;
    }
    public String getNome(){
        return nome;
    }
    public void setNome(String nome){
        this.nome = nome;
    }
    public int getIdade(){
        return idade;
    }
    public void setIdade(int idade){
        this.idade = idade;
    }

    public void fazerAniversario(){
        idade++;
        System.out.println(nome + " fez aniversário e agora tem " + idade + " anos.");
    }
}
