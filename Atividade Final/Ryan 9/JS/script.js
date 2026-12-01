// Nosso "banco de dados" em memória (Vetor)
// Começa vazio: ao recarregar a página, os usuários somem e o cadastro volta do zero.
let usuarios = [];

// Guarda o índice do usuário que está sendo editado (null = nenhum)
let indiceEditando = null;

const nomeInput = document.getElementById('usuario');
const senhaInput = document.getElementById('senha');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');

function renderizarTabela() {
    const lista = document.getElementById('listaUsuarios');
    lista.innerHTML = '';

    usuarios.forEach((user, index) => {
        const linha = document.createElement('tr');

        const tdNome = document.createElement('td');
        tdNome.textContent = user.nome;

        const tdSenha = document.createElement('td');
        tdSenha.textContent = user.senha;

        const tdAcoes = document.createElement('td');

        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';
        btnEditar.className = 'btn-editar';
        btnEditar.addEventListener('click', () => editarUsuario(index));

        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'Excluir';
        btnExcluir.className = 'btn-excluir';
        btnExcluir.addEventListener('click', () => removerUsuario(index));

        tdAcoes.appendChild(btnEditar);
        tdAcoes.appendChild(btnExcluir);

        linha.appendChild(tdNome);
        linha.appendChild(tdSenha);
        linha.appendChild(tdAcoes);
        lista.appendChild(linha);
    });
}

function salvarUsuario() {
    const nome = nomeInput.value.trim();
    const senha = senhaInput.value.trim();

    if (nome === '' || senha === '') {
        alert('pfv preencha todos os campos!');
        return;
    }

    if (indiceEditando === null) {
        // Modo cadastro
        usuarios.push({ nome: nome, senha: senha });
    } else {
        // Modo edição: atualiza o usuário existente
        usuarios[indiceEditando] = { nome: nome, senha: senha };
    }

    sairDoModoEdicao();
    renderizarTabela();
}

function editarUsuario(index) {
    indiceEditando = index;

    // Joga os dados do usuário nos campos para serem alterados
    nomeInput.value = usuarios[index].nome;
    senhaInput.value = usuarios[index].senha;

    btnSalvar.textContent = 'Salvar';
    btnCancelar.style.display = 'inline-block';
    nomeInput.focus();
}

function removerUsuario(index) {
    usuarios.splice(index, 1);

    // Ajusta o modo de edição se a exclusão afetar o usuário em edição
    if (indiceEditando !== null) {
        if (indiceEditando === index) {
            sairDoModoEdicao();
        } else if (indiceEditando > index) {
            indiceEditando--;
        }
    }

    renderizarTabela();
}

function sairDoModoEdicao() {
    indiceEditando = null;
    nomeInput.value = '';
    senhaInput.value = '';
    btnSalvar.textContent = 'Cadastrar';
    btnCancelar.style.display = 'none';
}

btnSalvar.addEventListener('click', salvarUsuario);
btnCancelar.addEventListener('click', sairDoModoEdicao);

renderizarTabela();