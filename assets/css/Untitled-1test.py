class Gafanhoto:
    def __init__(self):
        self.nome = ''
        self.idade = 0

    def aniversario(self):
        self.idade += 1

    def msg(self):
        return f"{self.nome} é aluno(a) e tem {self.idade} anos"


g1 = Gafanhoto()
g1.nome = 'Junior Eberhardt'
g1.idade = 41
g1.aniversario()

print(g1.msg())

g2 = g1
g2.nome = 'Ana'
g2.idade = 33
g2.aniversario()

print(g2.msg())
