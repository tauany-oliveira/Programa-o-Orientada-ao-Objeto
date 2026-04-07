// Atividade 1

class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
    console.log(`Olá meu nome é ${this.nome},  e tenho ${this.idade} anos.`)
  }
}

/*Eles são vampiros, por isso a idade :) */ 

let Katerina = {
  nome: "Katerina Petrova",
  idade: 547
};

let Elijah = {
    nome: " Elijah Mikaelson",
    idade: 1.052
};

let Stefan = {
    nome: "Stefan Salvatore",
    idade: 171
}

let pessoa1 = new Pessoa("Katerina Petrova", 547);
console.log(pessoa1);
let pessoa2 = new Pessoa("Elijah Mikaelson", 1.052);
console.log(pessoa2);
let pessoa3 = new Pessoa("Stefan Salvatore", 171)
console.log(pessoa3)

// Atividade 2
class Carro {
  constructor(marca, modelo, velocidade = 0) {
    this.marca = marca;
    this.modelo = modelo;
    this.velocidade = velocidade;
  }

  acelerar() {
    this.velocidade += 10;
    console.log(`Aceleração... velocidade atual: ${this.velocidade}`);
  }

  frear() {
    if (this.velocidade > 0) {
      this.velocidade -= 10;
      console.log(`Freando... Velocidade: ${this.velocidade}`);
    }
  }

  mostrarVelocidade() {
    console.log(`Velocidade atual: ${this.velocidade}`);
  }
}

let primeiroCarro = new Carro("Chevrolet", "Impala");
primeiroCarro.mostrarVelocidade();
primeiroCarro.acelerar();



// Atividade 3 
class ContaBancaria {
  constructor(titular, saldo = 0) {
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(valor) {
    if (valor > 0) {
      this.saldo += valor;
      console.log(`Depósito do valor de R$ ${valor} realizado!`);
    } else {
      console.log("Valor inválido");
    }
  }

  sacar(valor) {
    if (valor > 0) {
      if (valor <= this.saldo) {
        this.saldo -= valor;
        console.log(`Saque no valor de R$ ${valor} realizado!`);
      } else {
        console.log("Saldo insuficiente");
      }
    } else {
      console.log("Valor inválido");
    }
  }

  verSaldo() {
    console.log(`Saldo atual: R$ ${this.saldo}`);
  }
}

let minhaConta = new ContaBancaria("Marciele", 10);

minhaConta.verSaldo();
minhaConta.depositar(500);
minhaConta.sacar(600);
minhaConta.verSaldo();