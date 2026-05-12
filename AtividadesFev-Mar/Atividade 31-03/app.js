console.log("JS Iniciado")

const form = document.getElementById("formCadastro");

document.getElementById("nome1").value = localStorage.getItem("nome")
document.getElementById("email1").value = localStorage.getItem("email")
document.getElementById("tel1").value = localStorage.getItem("tel")
document.getElementById("idade1").value = localStorage.getItem("idade")

resultado.style.display = "none"

const divUser = document.getElementById("divUsuarios");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome1").value;
  const email = document.getElementById("email1").value;
  const tel = document.getElementById("tel1").value;
  const idade = document.getElementById("idade1").value;

  const resultado = document.getElementById("resultado");

  resultado.InnerHTML = "";

  const p1 = document.createElement("p");
  p1.textContent = "Nome: " + nome;

  const p2 = document.createElement("p");
  p2.textContent = "Email: " + email;

  const p3 = document.createElement("p");
  p3.textContent = "Telefone: " + tel;

  const p4 = document.createElement("p");
  p4.textContent = "Idade: " + idade;

  resultado.appendChild(p1);
  resultado.appendChild(p2);
  resultado.appendChild(p3);
  resultado.appendChild(p4);

  localStorage.setItem("nome", nome)
  console.log("Nome Salvo! ( " + nome + " )")

  localStorage.setItem("email", email)
  console.log("E-mail Salvo! ( " + email + " )")

  localStorage.setItem("tel", tel)
  console.log("Telefone Salvo! ( " + tel + " )")

  localStorage.setItem("idade", idade)
  console.log("Idade Salva! ( " + idade + " )")

  resultado.style.display = "block"

  setTimeout(() => {
    resultado.style.display = "none"
  }, 2000);

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  resultado.innerHTML = "Cadastro Realizado!!";
  resultado.style.color = "green";

  listarUsuarios();

  form.reset();

});