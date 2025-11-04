// src/usuario.js

const usuarios = [];

// Função para cadastrar usuário
function cadastrarUsuario(nome, email, senha) {
    if (!nome || !email || !senha) {
        throw new Error("Todos os campos são obrigatórios.");
    }

    if (senha.length < 6) {
        throw new Error("A senha deve ter no mínimo 6 caracteres.");
    }

    const existe = usuarios.find(u => u.email === email);
    if (existe) {
        throw new Error("E-mail já cadastrado.");
    }

    const novoUsuario = { nome, email, senha };
    usuarios.push(novoUsuario);
    return novoUsuario;
}

// Função para login
function login(email, senha) {
    if (!email || !senha) {
        throw new Error("E-mail e senha são obrigatórios.");
    }

    const usuario = usuarios.find(u => u.email === email);
    if (!usuario) {
        throw new Error("Usuário não encontrado.");
    }

    if (usuario.senha !== senha) {
        throw new Error("Senha incorreta.");
    }

    return "Login realizado com sucesso!";
}

export { cadastrarUsuario, login, usuarios };
