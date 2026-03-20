class Pessoa {
    constructor(nome, cargo) {
        this.nome = nome;
        this.cargo = cargo;
    }

    mostrar(){
        console.log(`Nome: ${this.nome}\nCargo: ${this.cargo}\n`);
    }
}

class FabricaPessoa {
    criarPessoa(nome, cargo) {
        throw new Error("Este método deve ser implementado!");
    }
}

class FabricaAdministrativo extends FabricaPessoa {
    criarPessoa(nome, cargo) {
        return new Pessoa(nome, "Administrativo");
    }
}

class FabricaAluno extends FabricaPessoa {
    criarPessoa(nome, cargo) {
        return new Pessoa(nome, "Aluno");
    }
}

class FabricaProfessor extends FabricaPessoa {
    criarPessoa(nome, cargo) {
        return new Pessoa(nome, "Professor");
    }
}

class FabricaPublico extends FabricaPessoa {
    criarPessoa(nome, cargo) {
        return new Pessoa(nome, "Público");
    }
}

// Cliente
const fabricaAdmin = new FabricaAdministrativo();
const admin = fabricaAdmin.criarPessoa("John", "Administrador");
admin.mostrar();

const fabricaAluno = new FabricaAluno();
const aluno = fabricaAluno.criarPessoa("André", "Aluno");
aluno.mostrar();

const fabricaProfessor = new FabricaProfessor();
const professor = fabricaProfessor.criarPessoa("Vinicius", "Professor");
professor.mostrar();

const fabricaPublico = new FabricaPublico();
const publico = fabricaPublico.criarPessoa("Lucio", "Professor");
publico.mostrar();