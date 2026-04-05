// exemplo simples

console.log("Site afiliado Amazon carregado");


// animação simples ao rolar

window.addEventListener("scroll", function(){

let produtos = document.querySelectorAll(".produto");

produtos.forEach(function(produto){

let pos = produto.getBoundingClientRect().top;

if(pos < window.innerHeight - 100){

produto.style.opacity = "1";
produto.style.transform = "translateY(0)";

}

});

});