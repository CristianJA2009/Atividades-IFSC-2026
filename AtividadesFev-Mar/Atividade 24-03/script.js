console.log("JS Iniciado")

const form = document.getElementById('form1');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const idade = document.getElementById('idade').value;
    const tel = document.getElementById('tel').value;

    console.log('Nome: ' + nome)
    console.log('Email: ' + email)
    console.log('Idade: ' + idade)
    console.log('Telefone: ' + tel)

    if (nome === "" || email === "" || idade === "" || tel === "") {
        resultado.innerHTML = '<p class="err">Preencha todos os campos!</p>';
        return;
    }
    if (!email.includes('@')) {
        resultado.innerHTML = '<p class="err">Email inválido!</p>';
        return;
    }
    if (isNaN(idade)) {
        resultado.innerHTML = '<p class="err">Idade Inválida!</p>';
        return;
    }
    if (idade <= 0) {
        resultado.innerHTML = '<p class="err">Idade inválida!</p>';
        return;
    }
    if (tel.length < 8) {
        resultado.innerHTML = '<p class="err">Insira um telefone válido!</p>';
        return;
    }

    

    resultado.style.display = 'block';
    resultado.innerHTML = '<p>Cadastro realizado!</p>';
    form.reset();

    setTimeout(() => {
        resultado.style.display = 'none';
    }, 5000);

});



console.log("JS Finalizado")