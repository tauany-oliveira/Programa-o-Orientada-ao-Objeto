//Atividade 9
class Veiculo {
    constructor(marca, ano){
        this.marca = marca;
        this.ano= ano;
    }

     info(){
        console.log(`Marca: ${this.marca}`);
        console.log(`Ano: ${this.ano}`);
     } 
}

class Carro {
    constructor(marca, ano, portas){
        this.veiculo = new Veiculo(marca, ano);
        this.portas= portas;
    }
    info(){
        this.veiculo.info();
        console.log(`Portas: ${this.portas}`);
    }

}

class Moto{
    constructor(marca, ano, cilindradas){
        this.veiculo= new Veiculo(marca, ano);
        this.cilindradas = cilindradas;
    }

info(){
    this.veiculo.info();
    console.log(`Cilindradas: ${this.cilindradas}`);
}

}

let Carro1 = new Carro("BYD", 2022, 4);
let Moto1 = new Moto("Honda", 2015, 250);

console.log("Informações do Carro1:");
carro.info();
console.log("Informações da Moto1:");
moto.info();



//Atividade 10
class Produto {
    constructor(nome,preco ){
        this.nome = nome;
        this.preco = preco;
    }
info(){
    console.log("Produto:" + this.nome + "- Preço: R$" + this.preco);
}

}

class Carrinho{
    constructor(){
        this.produtos = []
    }
adicionarProduto(produto){
    this.produtos.push(produto);
}

mostrarCarrinho(){
    console.log("Produtos no carrinho");
        console.log(this.produtos[0].nome + "- R$" + this.produtos[0].preco);
        console.log(this.produtos[1].nome + "- R$" + this.produtos[1].preco);

}

calcularTotal(){
    var total = this.produtos[0].preco + this.produtos[1].preco;
    return total;
}
}

var camisa = new Produto("camisa", 59);
var calca = new Produto ("calça", 150);

var carrinho = new Carrinho();
carrinho.adicionarProduto(camisa);
carrinho.adicionarProduto(calca);

carrinho.mostrarCarrinho();
console.log("Total: " + carrinho.calcularTotal());