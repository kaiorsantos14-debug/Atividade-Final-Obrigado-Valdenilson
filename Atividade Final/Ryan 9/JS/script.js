let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
           let editando = null;
         let nome = document.getElementById("usuario");
       let senha = document.getElementById("senha");
let salvar = document.getElementById("btnSalvar");
let cancelar = document.getElementById("btnCancelar");function mostrar() {
let lista = document.getElementById("listaUsuarios");
lista.innerHTML = "";
    for (let posicao = 0; posicao < usuarios.length; posicao++) {
        lista.innerHTML += `
            <tr><td>${usuarios[posicao].nome}</td><td>${usuarios[posicao].senha}</td> <td>
            <button onclick="editarUsuario(${posicao})">Editar</button>
            <button onclick="excluirUsuario(${posicao})">Excluir</button>
         </td>
            </tr> `;
    }
}

function salvarUsuario() {
    if (nome.value == "" || senha.value == "") {
        alert("Preencha todos os campos!");
        return;}
    if (editando == null) {
        usuarios.push({
        nome: nome.value,senha: senha.value
        });} else {
        usuarios[editando] = {nome: nome.value,senha: senha.value};}
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    limpar();
    mostrar();
}
function editarUsuario(posicao) {
    editando = posicao;
    nome.value = usuarios[posicao].nome;
    senha.value = usuarios[posicao].senha;
    salvar.innerHTML = "Salvar";
    cancelar.style.display = "inline";
}
function excluirUsuario(posicao) {usuarios.splice(posicao, 1);
if (editando == posicao) { limpar();
    } else if (editando != null && editando > posicao) {
 editando--;
    }
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    mostrar();
}
function limpar() {
    editando = null;nome.value = "";senha.value = "";
     salvar.innerHTML = "Cadastrar";
    cancelar.style.display = "none";}
salvar.onclick = salvarUsuario;
cancelar.onclick = limpar;
mostrar();
