const form = document.getElementById("form");
const resultado = document.getElementById("resultado");

resultado.style.display = "none";

window.onload = function () {
    listarUsuarios();
}

if (!nome == "" || !email == "") {
    document.getElementById("nome").value = localStorage.getItem("nome")
    document.getElementById("email").value = localStorage.getItem("email")
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (nome == "" || email == "" || senha == "") {
        resultado.style.display = "block"
        document.body.style.backgroundColor = "lightcoral"
        resultado.innerHTML = "Preencha todos os campos!"
        setTimeout(() => {
            document.body.style.backgroundColor = "whitesmoke"
            resultado.style.display = "none";
        }, 1000);
        return
    }
    if (!email.includes("@")) {
        resultado.style.display = "block"
        document.body.style.backgroundColor = "lightcoral"
        resultado.innerHTML = "Insira um email válido!"
        setTimeout(() => {
            document.body.style.backgroundColor = "whitesmoke"
            resultado.style.display = "none";
        }, 1000);
        return
    }
    if (senha.length < 6) {
        resultado.style.display = "block"
        document.body.style.backgroundColor = "lightcoral"
        resultado.innerHTML = "Senha muito curta!"
        setTimeout(() => {
            document.body.style.backgroundColor = "whitesmoke"
            resultado.style.display = "none";
        }, 1000);
        return
    }

    console.log(nome)
    console.log(email)
    console.log(senha)

    localStorage.setItem("nome", nome)
    localStorage.setItem("email", email)

    resultado.style.display = "block"
    resultado1.style.display = "none"

    resultado.innerHTML = "Cadastro realizado com sucesso!";

    document.body.style.backgroundColor = "lightgreen"

    setTimeout(() => {
        document.body.style.backgroundColor = "whitesmoke"
        resultado.style.display = "none";
        window.location.reload();
    }, 1000);

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    let novoUsuario = {
        nome: nome,
        email: email,
    };

    usuarios.push(novoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    listarUsuarios();

    form.reset();
})

function listarUsuarios() {

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    let qtd = 0;

    usuarios.forEach(function (user) {

        qtd += 1;

        const p = document.createElement('p');

        p.innerHTML =
            '<div class="usuario">' +
            'Nome: ' + user.nome + '<br>' +
            'Email: ' + user.email + '<br>' +
            '</div>'

        resultado1.appendChild(p);
    });

    document.getElementById("quantidade").innerHTML = "Usuários : " + qtd;

}

document.getElementById("limpar").addEventListener("click", function () {
    localStorage.clear();
    alert("Cadastros excluídos!")
    window.location.reload();
})

