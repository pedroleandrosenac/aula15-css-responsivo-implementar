const btnPergunta1 = document.querySelector("#faq-pergunta-1")
const resposta1 = document.querySelector("#faq-resposta-1")

btnPergunta1.addEventListener("click", function(){
    resposta1.classList.toggle("escondida")
})