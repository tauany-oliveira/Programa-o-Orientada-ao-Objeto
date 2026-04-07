// Atividade 7

class Livro{
    constructor(titulo, autor){
        this.titulo = titulo;
        this.autor = autor;
    }
}

let livro1 = new Livro ("O Principe Cruel", "Holly Black");
let livro2 = new Livro("Caraval", "Stephanie Garber");
let livro3 = new Livro("Um Estranho Irresistível", "Lisa Kleypas");

let livros = [];
livros[0] = livro1;
livros[1] = livro2;
livros[2] = livro3;

console.log("Livro: ");
console.log(livros[0].titulo);
console.log("- Autor: ");
console.log(livros[0].autor);

console.log("Livro: ");
console.log(livros[1].titulo);
console.log("- Autor: ");
console.log(livros[1].autor);

console.log("Livro: ");
console.log(livros[2].titulo);
console.log("- Autor: ");
console.log(livros[2].autor);


// Atividade 8
class Usuario {
  #senha;

  constructor(nome, senha) {
    this.nome = nome;
    this.#senha = senha;
  }

  verificarSenha(senhaDigitada) {
    if (senhaDigitada == this.#senha) {
      alert("Acesso permitido");
    } else {
      alert("Acesso negado");
    }
  }
}

let usuario = new Usuario("Plutão", "134340");
let senhaDigitada = prompt("Digite a senha:");
usuario.verificarSenha(senhaDigitada);

