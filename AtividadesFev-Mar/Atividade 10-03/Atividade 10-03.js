var x = "";
var y = "";

function numeros() {
    var x = +prompt("Digite o PRIMEIRO número :");
    var y = +prompt("Digite o SEGUNDO número :");
    console.log(x)
    console.log(y)
    if (isNaN(x) || isNaN(y)) {
        alert("Digite dois números válidos!")
        numeros()
    }
    else if (x == 0 || y == 0) {
        alert("Não pode conter 0!")
        numeros()
    }
    else {
        alert("Números : " + x + " e " + y)
        soma = x + y;
        sub = x - y;
        mult = x * y;
        div = x / y;
    }

}

numeros()

document.getElementById("r1").textContent = "Soma : " + soma;
document.getElementById("r2").textContent = "Subtração : " + sub;
document.getElementById("r3").textContent = "Multiplicação : " + mult;
document.getElementById("r4").textContent = "Divisão : " + div;
