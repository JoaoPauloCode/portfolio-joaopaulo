// Validação do formulário

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nome === "" || email === "" || mensagem === "") {

        alert("Preencha todos os campos.");
        return;
    }

    if (!emailValido.test(email)) {

        alert("Digite um e-mail válido.");
        return;
    }

    alert("Mensagem enviada com sucesso!");

    formulario.reset();
});

// Tema claro e escuro

const temaBtn = document.getElementById("temaBtn");

temaBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        temaBtn.textContent = "☀️ Tema Claro";
    } else {
        temaBtn.textContent = "🌙 Tema Escuro";
    }
});