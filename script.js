document.addEventListener("DOMContentLoaded", function() {
    const formulario = document.getElementById("formulario-contato");

    formulario.addEventListener("submit", function(evento) {
        // Impede que a página recarregue automaticamente ao clicar em enviar
        evento.preventDefault();

        // Captura os dados digitados e remove espaços vazios nas pontas
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        // 1. Validação de campos vazios
        if (nome === "" || email === "" || mensagem === "") {
            alert("Por favor, preencha todos os campos obrigatórios do formulário.");
            return;
        }

        // 2. Validação do formato do e-mail usando expressão regular
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            alert("Por favor, digite um endereço de e-mail com formato válido (exemplo: nome@dominio.com).");
            return;
        }

        // 3. Simulação de envio com sucesso exigida pela Uninter
        alert("Mensagem enviada com sucesso!");

        // Limpa todos os campos do formulário na tela
        formulario.reset();
    });
});
