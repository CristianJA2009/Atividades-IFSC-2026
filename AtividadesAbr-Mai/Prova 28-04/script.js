const form = document.getElementById("form");
const resultado = document.getElementById("resultado");
const cadastrar = document.getElementById("submit");
const feedback = document.getElementById("feedback");

document.getElementById("nome").value = localStorage.getItem("nome")
document.getElementById("email").value = localStorage.getItem("email")
document.getElementById("telefone").value = localStorage.getItem("telefone")

function listarUsuarios() {
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    resultado.innerHTML = ""
    usuarios.forEach(function (user) {

        const p = document.createElement('p');

        p.innerHTML =
            'Nome: ' + user.nome + '<br>' +
            'Email: ' + user.email + '<br>' +
            'Telefone: ' + user.telefone + '<hr>';

        resultado.appendChild(p);
    });
}

window.onload = function () {
    listarUsuarios();
}


form.addEventListener("submit", function (event) {
    event.preventDefault()
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;

    if (nome == '') {
        cadastrar.style.backgroundColor = 'red'
        feedback.textContent = 'Nome é obrigatório.'
        setTimeout(() => {
            cadastrar.style.backgroundColor = 'green'
            feedback.textContent = ''
        }, 800);
    }
    else if (email == '') {
        cadastrar.style.backgroundColor = 'red'
        feedback.textContent = 'Email é obrigatório.'
        setTimeout(() => {
            cadastrar.style.backgroundColor = 'green'
            feedback.textContent = ''
        }, 800);
    }
    else if (email == '') {
        cadastrar.style.backgroundColor = 'red'
        feedback.textContent = 'Telefone é obrigatório.'
        setTimeout(() => {
            cadastrar.style.backgroundColor = 'green'
            feedback.textContent = ''
        }, 800);
    }
    else if (nome == '' || email == '' || telefone == '') {
        cadastrar.style.backgroundColor = 'red'
        feedback.textContent = "Preencha todos os campos!"
        setTimeout(() => {
            cadastrar.style.backgroundColor = 'green'
            feedback.textContent = ''
        }, 800);
    }
    else if (telefone.length < 8) {
        cadastrar.style.backgroundColor = 'red'
        feedback.innerHTML = "Telefone com caracteres menores que 8";
        setTimeout(() => {
            cadastrar.style.backgroundColor = 'green'
            feedback.textContent = ''
        }, 800);
    }
    else if (telefone.length > 8) {
        cadastrar.style.backgroundColor = 'red'
        feedback.innerHTML = "Telefone com caracteres maiores que 8";
        setTimeout(() => {
            cadastrar.style.backgroundColor = 'green'
            feedback.textContent = ''
        }, 800);
        return;
    }
    else {
        feedback.textContent = "Formulário enviado com sucesso!"

        let novoUsuario = {
            nome: nome,
            email: email,
            telefone: telefone
        };

        // Carrega a lista existente antes de adicionar
        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        usuarios.push(novoUsuario);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        setTimeout(() => {
            listarUsuarios();
            form.reset();
            feedback.textContent = '';
            window.location.reload();
        }, 1500);
    }
})