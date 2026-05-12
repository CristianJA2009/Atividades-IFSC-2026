let usuarios = [];

function cadastrar() {
    let nome = document.getElementById("nome").value;
    let sobrenome = document.getElementById("sobrenome").value;
    let idade = document.getElementById("idade").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;

    let mensagem = document.getElementById("mensagem");
    mensagem.innerText = "";

    if (!nome || !sobrenome) {
        mensagem.innerText = "Nome e sobrenome são obrigatórios";
        mensagem.style.color = "red";
        return;
    }

    if (!idade || idade < 1) {
        mensagem.innerText = "Idade inválida";
        mensagem.style.color = "red";
        return;
    }

    if (!email.includes("@")) {
        mensagem.innerText = "Email inválido";
        mensagem.style.color = "red";
        return;
    }

    if (telefone.length !== 8) {
        mensagem.innerText = "Telefone deve ter 8 dígitos";
        mensagem.style.color = "red";
        return;
    }

    usuarios.push({ nome, sobrenome, idade, email, telefone });

    mensagem.innerText = "Usuário cadastrado!";
    mensagem.style.color = "green";

    limparCampos();
    renderizar();
}

function renderizar() {
    let lista = document.getElementById("listaUsuarios");
    lista.innerHTML = "";

    usuarios.forEach((u, i) => {
        let div = document.createElement("div");
        div.classList.add("usuario");

        div.innerHTML = `
            <strong>${u.nome} ${u.sobrenome}</strong>
            <p>${u.idade} anos</p>
            <p>${u.email}</p>
            <p>${u.telefone}</p>

            <div class="acoes">
                <button class="btn-editar" onclick="editar(${i})">Editar</button>
                <button class="btn-excluir" onclick="excluir(${i})">Excluir</button>
            </div>
        `;

        lista.appendChild(div);
    });

    if (usuarios.length > 0) {
        let btn = document.createElement("button");
        btn.innerText = "Excluir TODOS";
        btn.classList.add("btn-todos");
        btn.onclick = () => {
            usuarios = [];
            renderizar();
        };
        lista.appendChild(btn);
    }
}

function editar(i) {
    let u = usuarios[i];

    document.getElementById("nome").value = u.nome;
    document.getElementById("sobrenome").value = u.sobrenome;
    document.getElementById("idade").value = u.idade;
    document.getElementById("email").value = u.email;
    document.getElementById("telefone").value = u.telefone;

    usuarios.splice(i, 1);
    renderizar();
}

function excluir(i) {
    usuarios.splice(i, 1);
    renderizar();
}

function limparCampos() {
    document.getElementById("nome").value = "";
    document.getElementById("sobrenome").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("email").value = "";
    document.getElementById("telefone").value = "";
}