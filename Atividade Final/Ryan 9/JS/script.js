let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
let editando = null;
const nome = document.getElementById('usuario');
const senha = document.getElementById('senha');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');
function guardar() {
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
}
function mostrarUsuarios() {
    let lista = document.getElementById('listaUsuarios');
    lista.innerHTML = '';
    usuarios.forEach(function(user, i) {
        let linha = document.createElement('tr');
        let tdNome = document.createElement('td');
        tdNome.textContent = user.nome;
        let tdSenha = document.createElement('td');
        tdSenha.textContent = user.senha;
        let tdBotoes = document.createElement('td');
        let editar = document.createElement('button');
        editar.textContent = 'Editar';
        editar.className = 'btn-editar';
        editar.onclick = function() { editarUsuario(i);
        };
        let excluir = document.createElement('button');
        excluir.textContent = 'Excluir';
        excluir.className = 'btn-excluir';
        excluir.onclick = function() {
            excluirUsuario(i);
        };
        tdBotoes.appendChild(editar);
        tdBotoes.appendChild(excluir);
        linha.appendChild(tdNome);
        linha.appendChild(tdSenha);
        linha.appendChild(tdBotoes);
        lista.appendChild(linha);
    });
}
function salvarUsuario() {
    if (nome.value == '' || senha.value == '') {
        alert('Preencha todos os campos!');
        return;
    }
    let usuario = {
        nome: nome.value,
        senha: senha.value
    };
    if (editando == null) {
        usuarios.push(usuario);
    } else {
        usuarios[editando] = usuario;
    }
    guardar();
    limpar();
    mostrarUsuarios();
}
function editarUsuario(i) {
    nome.value = usuarios[i].nome;
    senha.value = usuarios[i].senha;
    editando = i;
    btnSalvar.textContent = 'Salvar';
    btnCancelar.style.display = 'inline-block';
}
function excluirUsuario(i) {
    usuarios.splice(i, 1);
    if (editando == i) {
        limpar();
    } else if (editando > i) {
        editando--;
    }
    guardar();
    mostrarUsuarios();
}
function limpar() {
    nome.value = '';
    senha.value = '';
    editando = null;
    btnSalvar.textContent = 'Cadastrar';
    btnCancelar.style.display = 'none';
}
btnSalvar.addEventListener('click', salvarUsuario);
btnCancelar.addEventListener('click', limpar);
mostrarUsuarios();