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
        resultado.innerHTML = 'Preencha todos os campos!';
        return;
    }
    if (!email.includes('@')) {
        resultado.innerHTML = 'Email inválido!';
        return;
    }

    form.reset();

    resultado.style.display = 'block';
    resultado.innerHTML = '<p>Cadastro realizado!</p>';

    setTimeout(() => {
        resultado.style.display = 'none';
    }, 5000);

});



console.log("JS Finalizado")