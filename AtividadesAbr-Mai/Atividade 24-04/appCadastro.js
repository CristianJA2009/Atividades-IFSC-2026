const form = document.getElementById("formCadastro");

let resultado = document.getElementById("resultado");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let senha = document.getElementById("senha").value;
    if (nome == "" || email == "") {
        resultado.innerHTML = "Preencha todos os campos";
        return;
    }

    if (telefone.length !== 8) {
        alert("Telefone deve ter 8 caracteres");
        return;
    }
    if (senha.trim() == "") {
        alert("Senha não pode ser vazia");
        return;
    }
    let usuario = {
        nome: nome,
        email: email,
        telefone: telefone,
        senha: senha
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));
    resultado.innerHTML = "Cadastro realizado!"
});

