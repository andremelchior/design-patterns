class Pessoa {
    constructor(id, nome, idade){
        this.id = id;
        this.nome = nome;
        this.idade = idade;
    }

    clone(){
        return new Pessoa(this.id, this.nome, this.idade);
    }
}

class GerenciaPessoa {
    constructor(){
        this.pessoas = {};
    }

    addPessoa(id, nome, idade){
        this.pessoas[id] = new Pessoa(id, nome, idade);
    }

    getPessoaById(id){
        const pessoaOriginal = this.pessoas[id];
        if(pessoaOriginal){
            return pessoaOriginal.clone();
        } else {
            return null;
        }
    }
}

// Uso
const gerencia = new GerenciaPessoa();

gerencia.addPessoa(1, "João", 30);
gerencia.addPessoa(2, "Joana", 25);
gerencia.addPessoa(3, "José", 33);

const pessoaClone = gerencia.getPessoaById(1);

if(pessoaClone){
    pessoaClone.nome = "João Clonado";
}

console.log('Pessoa Original:--------- ');
console.log(gerencia.getPessoaById(1));
console.log(gerencia.getPessoaById(2));
console.log(gerencia.getPessoaById(3));

console.log('Pessoa Clonada:-----------');
console.log(pessoaClone);