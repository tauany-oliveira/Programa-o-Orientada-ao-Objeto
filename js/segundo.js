//Atividade 4
class Animal{
    constructor(nome){
        this.nome = nome;
    }

    falar(){
        console.log("");
    }
}

class Cachorro{
    constructor(nome){
        this.animal = new Animal(nome);
        }

        falar(){
            console.log("AU AU");
        }
}

class Gato {
    constructor(nome){
        this.animal = new Animal(nome);
    }
    falar(){
        console.log("Miau");
    }
}

let oCachorro = new Cachorro("Spike");
let oGato = new Gato ("Nefertiti");

console.log(`Spiken, late:`);
oCachorro.falar();

console.log(`Nefertiti, mia`);
oGato.falar();


//Atividade 5
class Produto{
    constructor(nome, preco, quantidade){
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }
    calcularTotal(){
        return this.preco * this.quantidade;
    }
}

let batom = new Produto("Batom Cremoso", 67,1);
console.log(`Produto: ${batom.nome}`);
console.log(`Preço: R$ ${batom.preco} `);
console.log(`Quantidade: ${batom.quantidade}`);
console.log(`Total: R$ ${batom.calcularTotal()}`);

//Atividade 6
class Aluno {
  constructor(nome, nota1, nota2) {
    this.nome = nome;
    this.nota1 = nota1;
    this.nota2 = nota2;
  }

  calcularMedia() {
    let media = (this.nota1 + this.nota2) / 2;
    if (media >= 7) {
      console.log("Aluno " + this.nome + " Aprovado! Média: " + media);
    } else {
      console.log("Aluno " + this.nome + " Reprovado! Média: " + media);
    }
  }
}

let primeiroAluno = new Aluno("Daisy", 10, 6);
primeiroAluno.calcularMedia();
