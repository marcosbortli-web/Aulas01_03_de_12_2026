let texto = document.getElementById("texto");
let botao = document.getElementById("botao");
let body = document.getElementById("tema");
let eventListener = document.getElementById("eventlistner");

botao.addEventListener( 'click', function() {
    
    let container = document.getElementById("container");
    console.log(container);
    container.innerHTML = "<p>Novo Parágrafo</p>"
    texto.textContent = "Olá Palmas";
    container.style.alignItems = "center";
    container.style.justifyContent = "center";
    container.style.display = "flex";
    if(body.classList[0] == "cor"){
    body.classList.remove("cor");
    body.classList.add("cor-white");
}   else{
    body.classList.remove("cor-white");
    body.classList.add("cor");
}
alert("Carregando...");


})
eventListener.onclick = function() {
    alert("Você acionou o event listner!");
}
