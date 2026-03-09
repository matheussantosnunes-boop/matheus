// Selecionamos o botão e o texto da curiosidade pelos IDs que criamos no HTML
const botao = document.getElementById('botaoInterativo');
const mensagem = document.getElementById('mensagemCuriosidade');

// Criamos uma função que "escuta" o clique do mouse
botao.addEventListener('click', function() {
    
    // O comando "toggle" funciona como um interruptor:
    // Se a classe "hidden" estiver lá, ele tira. Se não estiver, ele coloca.
    mensagem.classList.toggle('hidden');

    // Mudamos a cor do fundo da seção quando clica para dar um efeito legal
    const secaoInicio = document.getElementById('inicio');
    
    if (!mensagem.classList.contains('hidden')) {
        secaoInicio.style.backgroundColor = "#b9f6ca"; // Verde mais vivo
        botao.textContent = "Uau! Clique para fechar";
    } else {
        secaoInicio.style.backgroundColor = "#e8f5e9"; // Volta ao original
        botao.textContent = "Clique para uma curiosidade!";
    }
});