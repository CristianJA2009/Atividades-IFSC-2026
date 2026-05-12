const form = document.getElementById("formLogin");
let resultado = document.getElementById("resultado");
form.addEventListener("submit", function (event) {
    event.preventDefault();
    let nome = document.getElementById("nome").value;
    let senha = document.getElementById("senha").value;
    let usuarioSalvo = JSON.parse(localStorage.getItem("usuario"));

    if (!usuarioSalvo) {
        resultado.innerHTML = "Nenhum usuário cadastrado";
        return;
    }

    if (
        (nome === usuarioSalvo.nome || nome === usuarioSalvo.email) &&
        senha === usuarioSalvo.senha
    ) {
        window.location.href = "Home.html";
    } else {
        resultado.innerHTML = "Dados inválidos";
    }

});