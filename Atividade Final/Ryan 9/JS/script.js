
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
let editando = null;

function mostrar() {
    let lista = document.getElementById("listaUsuarios");
    lista.innerHTML = "";

    for (let i = 0; i < usuarios.length; i++) {
        let pessoa = usuarios.at(i);

        lista.innerHTML += "<tr>" +
            "<td>" + pessoa.nome + "</td>" +
            "<td>" + pessoa.senha + "</td>" +
            "<td>" +
            "<button class='btn-editar' onclick='editar(" + i + ")'>Editar</button>" +
            "<button class='btn-excluir' onclick='excluir(" + i + ")'>Excluir</button>" +
            "</td></tr>";
    }
}

function cadastrar() {
    let nome = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    if (nome == "" || senha == "") {
        alert("Preencha tudo!");
        return;
    }

    if (editando == null) {
        usuarios.push({nome: nome, senha: senha});
    } else {
        usuarios.splice(editando, 1, {nome: nome, senha: senha});
    }

    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    limpar();
    mostrar();
}

function editar(i) {
    editando = i;
    let pessoa = usuarios.at(i);

    document.getElementById("usuario").value = pessoa.nome;
    document.getElementById("senha").value = pessoa.senha;

    document.getElementById("btnSalvar").innerHTML = "Salvar";
    document.getElementById("btnCancelar").style.display = "inline";
}

function excluir(i) {
    usuarios.splice(i, 1);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    limpar();
    mostrar();
}

function limpar() {
    editando = null;

    document.getElementById("usuario").value = "";
    document.getElementById("senha").value = "";

    document.getElementById("btnSalvar").innerHTML = "Cadastrar";
    document.getElementById("btnCancelar").style.display = "none";
}

document.getElementById("btnSalvar").onclick = cadastrar;
document.getElementById("btnCancelar").onclick = limpar;

mostrar();
