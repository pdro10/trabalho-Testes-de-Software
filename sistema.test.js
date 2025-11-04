import { cadastrarUsuario, login, usuarios } from "sistema.js";
import { beforeEach, describe, expect, it } from "vitest";

describe("Sistema de Login e Cadastro", () => {
    beforeEach(() => {
        usuarios.length = 0;
    });

    it("deve cadastrar um usuário com sucesso", () => {
        const user = cadastrarUsuario("Pedro", "pedro@email.com", "123456");
        expect(user.nome).toBe("Pedro");
    });

    // 2 Testa se o login é realizado corretamente com credenciais válidas
    it("deve realizar login com sucesso", () => {
        cadastrarUsuario("Maria", "maria@email.com", "abcdef");
        const resultado = login("maria@email.com", "abcdef");
        expect(resultado).toBe("Login realizado com sucesso!");
    });

    // 3 Testa se dois usuários diferentes podem ser cadastrados
    it("deve permitir cadastrar dois usuários diferentes", () => {
        cadastrarUsuario("Ana", "ana@email.com", "123456");
        cadastrarUsuario("João", "joao@email.com", "654321");
        expect(usuarios.length).toBe(2);
    });

    // 4 Testa se o sistema retorna o objeto correto ao cadastrar
    it("deve retornar o objeto do usuário ao cadastrar", () => {
        const user = cadastrarUsuario("Lucas", "lucas@email.com", "abcdef");
        expect(user).toHaveProperty("email", "lucas@email.com");
    });

    // 5 Testa se o login ignora a ordem dos cadastros
    it("deve realizar login mesmo se o usuário foi cadastrado depois de outros", () => {
        cadastrarUsuario("A", "a@email.com", "111111");
        cadastrarUsuario("B", "b@email.com", "222222");
        const result = login("a@email.com", "111111");
        expect(result).toBe("Login realizado com sucesso!");
    });

    // 6 Testa senha no limite mínimo (6 caracteres)
    it("deve permitir senha com exatamente 6 caracteres", () => {
        const user = cadastrarUsuario("Caio", "caio@email.com", "123abc");
        expect(user.senha.length).toBe(6);
    });

    // 7 Testa emails com letras maiúsculas (caso sensível)
    it("deve cadastrar emails com letras maiúsculas sem erro", () => {
        const user = cadastrarUsuario("Bruna", "BRUNA@EMAIL.COM", "123456");
        expect(user.email).toBe("BRUNA@EMAIL.COM");
    });

    // 8 Testa login com senha contendo caracteres especiais
    it("deve permitir login com senha contendo caracteres especiais", () => {
        cadastrarUsuario("Rafa", "rafa@email.com", "@123$%");
        const result = login("rafa@email.com", "@123$%");
        expect(result).toBe("Login realizado com sucesso!");
    });

    // 9 Testa múltiplos cadastros em sequência
    it("deve cadastrar vários usuários em sequência", () => {
        for (let i = 1; i <= 5; i++) {
            cadastrarUsuario(`User${i}`, `user${i}@email.com`, "123456");
        }
        expect(usuarios.length).toBe(5);
    });

    // 10 Testa login após vários cadastros
    it("deve permitir login de um usuário específico após muitos cadastros", () => {
        for (let i = 1; i <= 5; i++) {
            cadastrarUsuario(`User${i}`, `user${i}@email.com`, "senha123");
        }
        const result = login("user3@email.com", "senha123");
        expect(result).toBe("Login realizado com sucesso!");
    });

    //     CASOS DE ERRO 

    // 11 Testa erro de senha curta no cadastro
    it("não deve permitir senha com menos de 6 caracteres", () => {
        expect(() => cadastrarUsuario("João", "joao@email.com", "123"))
            .toThrow("A senha deve ter no mínimo 6 caracteres.");
    });

    // 12 Testa erro de email duplicado
    it("não deve permitir cadastro com e-mail repetido", () => {
        cadastrarUsuario("Ana", "ana@email.com", "123456");
        expect(() => cadastrarUsuario("Ana2", "ana@email.com", "654321"))
            .toThrow("E-mail já cadastrado.");
    });

    // 13 Testa erro de login com senha incorreta
    it("não deve fazer login com senha errada", () => {
        cadastrarUsuario("Carlos", "carlos@email.com", "123456");
        expect(() => login("carlos@email.com", "errada"))
            .toThrow("Senha incorreta.");
    });

    // 14 Testa erro de login com email inexistente
    it("não deve fazer login com email que não existe", () => {
        expect(() => login("naoexiste@email.com", "123456"))
            .toThrow("Usuário não encontrado.");
    });

    // 15 Testa erro de cadastro com campo vazio
    it("não deve cadastrar se o nome estiver vazio", () => {
        expect(() => cadastrarUsuario("", "user@email.com", "123456"))
            .toThrow("Todos os campos são obrigatórios.");
    });

    // 16 Testa erro de login com email vazio
    it("não deve fazer login se o email estiver vazio", () => {
        expect(() => login("", "123456"))
            .toThrow("E-mail e senha são obrigatórios.");
    });

    // 17 Testa erro de login com senha vazia
    it("não deve fazer login se a senha estiver vazia", () => {
        cadastrarUsuario("Marta", "marta@email.com", "123456");
        expect(() => login("marta@email.com", ""))
            .toThrow("E-mail e senha são obrigatórios.");
    });

    // 18 Testa erro de cadastro com email vazio
    it("não deve cadastrar se o email estiver vazio", () => {
        expect(() => cadastrarUsuario("Paulo", "", "123456"))
            .toThrow("Todos os campos são obrigatórios.");
    });

    // 19 Testa erro de cadastro com senha vazia
    it("não deve cadastrar se a senha estiver vazia", () => {
        expect(() => cadastrarUsuario("Laura", "laura@email.com", ""))
            .toThrow("Todos os campos são obrigatórios.");
    });

    // 20 Testa erro de cadastro com nome e email vazios
    it("não deve cadastrar se nome e email estiverem vazios", () => {
        expect(() => cadastrarUsuario("", "", "123456"))
            .toThrow("Todos os campos são obrigatórios.");
    });

    //       CASOS DE BORDA 

    // 21 Testa senha exatamente com 6 caracteres (limite inferior válido)
    it("deve aceitar senha com exatamente 6 caracteres", () => {
        const user = cadastrarUsuario("Caio", "caio@email.com", "654321");
        expect(user.senha.length).toBe(6);
    });

    // 22 Testa senha muito longa
    it("deve aceitar senha muito longa sem erro", () => {
        const senhaLonga = "a".repeat(50);
        const user = cadastrarUsuario("Leo", "leo@email.com", senhaLonga);
        expect(user.senha.length).toBe(50);
    });

    // 23 Testa login com letras maiúsculas no email (sensibilidade de caso)
    it("deve falhar login se email for maiúsculo e o sistema for case sensitive", () => {
        cadastrarUsuario("Tiago", "tiago@email.com", "123456");
        expect(() => login("TIAGO@EMAIL.COM", "123456"))
            .toThrow("Usuário não encontrado.");
    });

    // 24 Testa login com espaços no email
    it("não deve permitir login com espaços no email", () => {
        cadastrarUsuario("Paula", "paula@email.com", "123456");
        expect(() => login(" paula@email.com ", "123456"))
            .toThrow("Usuário não encontrado.");
    });

    // 25 Testa cadastro com senha contendo apenas números
    it("deve permitir senha numérica", () => {
        const user = cadastrarUsuario("Jorge", "jorge@email.com", "999999");
        expect(user.senha).toBe("999999");
    });

    // 26 Testa cadastro com nome muito longo
    it("deve permitir nome longo sem erro", () => {
        const nome = "A".repeat(100);
        const user = cadastrarUsuario(nome, "longonome@email.com", "123456");
        expect(user.nome.length).toBe(100);
    });

    // 27 Testa cadastro com email contendo pontos e números
    it("deve permitir email com números e pontos", () => {
        const user = cadastrarUsuario("Roberto", "roberto.123@email.com", "123456");
        expect(user.email).toBe("roberto.123@email.com");
    });

    // 28 Testa login após cadastro de vários usuários
    it("deve permitir login mesmo com vários usuários cadastrados", () => {
        for (let i = 1; i <= 10; i++) {
            cadastrarUsuario(`User${i}`, `user${i}@mail.com`, "123456");
        }
        const result = login("user5@mail.com", "123456");
        expect(result).toBe("Login realizado com sucesso!");
    });

    // 29 Testa se o sistema não permite email duplicado em meio a vários cadastros
    it("não deve permitir e-mail duplicado entre vários cadastros", () => {
        for (let i = 1; i <= 5; i++) {
            cadastrarUsuario(`User${i}`, `email${i}@mail.com`, "123456");
        }
        expect(() => cadastrarUsuario("UserX", "email3@mail.com", "654321"))
            .toThrow("E-mail já cadastrado.");
    });

    // 30 Testa se o sistema não altera dados de outro usuário após login
    it("deve manter dados dos usuários independentes após login", () => {
        const u1 = cadastrarUsuario("Rita", "rita@email.com", "123456");
        const u2 = cadastrarUsuario("Léo", "leo@email.com", "abcdef");
        login("rita@email.com", "123456");
        expect(u1.email).not.toBe(u2.email);
    });
});
