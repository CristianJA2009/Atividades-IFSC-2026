const form = document.getElementById("formAnimal");
const resultado = document.getElementById("resultado");

function listarAnimais() {
    let animais = JSON.parse(localStorage.getItem("animais")) || [];
    resultado.innerHTML = ""
    animais.forEach(function (animal) {

        const p = document.createElement('p');

        p.innerHTML =
            'Raça: ' + animal.raca + '<br>' +
            'Cor: ' + animal.cor + '<br>' +
            'Idade: ' + animal.idade + '<br>' +
            'Ferido: ' + animal.ferido + '<br>' +
            'Gênero: ' + animal.genero + '<hr>'

        resultado.appendChild(p);
    });
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    let raca = document.getElementById("raca").value;
    let cor = document.getElementById("cor").value;
    let idade = document.getElementById("idade").value;
    let ferido = document.querySelector('input[name="feridas"]:checked').value;
    let genero = document.querySelector('input[name="genero"]:checked').value;

    if (raca == '' || cor == '' || idade == '' || ferido == '' || genero == '') {
        resultado.innerText = 'Preencha todos os campos!'
        setTimeout(() => {
            resultado.innerText = ''
        }, 1500);
    }
    else if (isNaN(idade)) {
        resultado.innerText = 'Insira uma idade válida'
        setTimeout(() => {
            resultado.innerText = ''
        }, 1500);
    }
    else {
        resultado.innerHTML = 'Cadastro de Animal concluído!'

        let animal = {
            raca: raca,
            cor: cor,
            idade: idade,
            ferido: ferido,
            genero: genero
        };

        // Lê, adiciona, salva
        let animais = JSON.parse(localStorage.getItem("animais")) || [];
        animais.push(animal);
        localStorage.setItem("animais", JSON.stringify(animais));

        setTimeout(() => {
            resultado.innerText = '';
            form.reset();
            window.location.reload()
        }, 1500);
    }
})

listarAnimais()