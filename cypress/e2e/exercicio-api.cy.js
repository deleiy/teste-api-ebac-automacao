/// <reference types="cypress" />
import { faker } from '@faker-js/faker';

describe('Testes da Funcionalidade Usuários', () => {

    it('Deve validar contrato de usuários', () => {
        cy.request('GET', '/usuarios').then((response) => {
            expect(response.status).to.equal(200);
            expect(response.body).to.have.property('usuarios');
            expect(response.body.usuarios).to.be.an('array'); 
        });
    });

    it('Deve listar usuários cadastrados', () => {
        cy.request('GET', '/usuarios').then((response) => {
            expect(response.status).to.equal(200);
            expect(response.body).to.have.property('quantidade');
        });
    });

    it('Deve cadastrar um usuário com sucesso', () => {
        let nome = faker.person.fullName();
        let email = faker.internet.email();
        let password = faker.internet.password();

        // Usa o comando customizado criado no commands.js
        cy.cadastrarUsuario(nome, email, password, "true")
            .then((response) => {
                expect(response.status).to.equal(201);
                expect(response.body.message).to.equal('Cadastro realizado com sucesso');
            });
    });

    it('Deve validar um usuário com email inválido', () => {
        let nome = faker.person.fullName();
        let email = faker.internet.email(); // Email fixo para forçar a duplicação
        let password = faker.internet.password();

        // 1. Cadastra o usuário pela primeira vez
        cy.cadastrarUsuario(nome, email, password, "true").then((response) => {
            expect(response.status).to.equal(201);
            
            // 2. Tenta cadastrar novamente com o MESMO email
            cy.cadastrarUsuario(nome, email, password, "true").then((responseErro) => {
                expect(responseErro.status).to.equal(400);
                expect(responseErro.body.message).to.equal('Este email já está sendo usado');
            });
        });
    });

    it('Deve editar um usuário previamente cadastrado', () => {
        let nome = faker.person.fullName();
        let email = faker.internet.email();
        let password = faker.internet.password();

        // Cria o usuário primeiro para garantir que existe
        cy.cadastrarUsuario(nome, email, password, "true").then(response => {
            let id = response.body._id;

            // Edita o usuário criado
            cy.request({
                method: 'PUT',
                url: `/usuarios/${id}`,
                body: {
                    "nome": `${nome} Editado`,
                    "email": email,
                    "password": password,
                    "administrador": "true"
                }
            }).then(responseEdit => {
                expect(responseEdit.status).to.equal(200);
                expect(responseEdit.body.message).to.equal('Registro alterado com sucesso');
            });
        });
    });

    it('Deve deletar um usuário previamente cadastrado', () => {
        let nome = faker.person.fullName();
        let email = faker.internet.email();
        let password = faker.internet.password();

        // Cria o usuário primeiro
        cy.cadastrarUsuario(nome, email, password, "true").then(response => {
            let id = response.body._id;

            // Deleta o usuário criado
            cy.request({
                method: 'DELETE',
                url: `/usuarios/${id}`
            }).then(responseDel => {
                expect(responseDel.status).to.equal(200);
                expect(responseDel.body.message).to.equal('Registro excluído com sucesso');
            });
        });
    });
});