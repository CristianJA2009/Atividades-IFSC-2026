const form = document.getElementById("formCadastro");

let resultado = document.getElementById("resultado");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    let nome = document.getElementById("nome").value;
    let funcao = document.getElementById("func").value;
    let cod_func = document.getElementById("cod_func").value;
    let senha = document.getElementById("senha").value;

    if (nome == "" || funcao == "") {
        resultado.innerHTML = "Preencha todos os campos";
        return;
    }
    if (isNaN(cod_func)) {
        alert("Insira um código válido!");
        return;
    }
    if (senha.trim() == "") {
        alert("Senha não pode ser vazia");
        return;
    }

    let usuario = {
        nome: nome,
        funcao: funcao,
        cod_func: cod_func,
        senha: senha
    };

    // Carrega a lista existente, adiciona o novo e salva
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    usuarios.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    resultado.innerHTML = "Cadastro realizado!";
    form.reset();
});
