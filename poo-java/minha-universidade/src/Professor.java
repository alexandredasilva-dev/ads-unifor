public class Professor extends Pessoa {

    // Atributos
    private String centro;

    // Construtores
    public Professor(String cpf, String nome, int idade, String centro){
        super(cpf, nome, idade);
        this.centro =  centro;
        
    }
    // Geteres e Seteres 
    public String getCentro(){
        return centro;

    }

    public void setCentro(String centro){
        this.centro = centro;
    }
    
    
    // Comportamento
    public void darAula() {
    System.out.println(getNome() + " está dando aula.");
    }
    
}
