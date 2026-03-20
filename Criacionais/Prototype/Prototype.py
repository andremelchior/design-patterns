import copy

class Pessoa:
    def __init__(self, id, nome, idade):
        self.id = id
        self.nome = nome
        self.idade = idade

    def __str__(self):
        return f'Nome: {self.nome} e idade {self.idade}'
    
    def clone(self):
        return Pessoa(self.id, self.nome, self.idade)
    
# class GerenciaPessoa:
#     def __init__():

    #def addPessoa(self, nome, idade, id):
        #self.pessoa[id] = Pessoa
    
    #def asPessoa():