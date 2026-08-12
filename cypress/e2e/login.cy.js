// cypress/support/commands.js

import { faker } from '@faker-js/faker';

Cypress.Commands.add('cadastrarUsuario', (nome, email, password, administrador) => {
    return cy.request({
        method: 'POST',
        url: '/usuarios',
        body: {
            nome,
            email,
            password,
            administrador
        },
        failOnStatusCode: false
    });
});

Cypress.Commands.add('token', () => {

    const nome = faker.person.fullName();
    const email = faker.internet.email();
    const password = faker.internet.password();

    return cy.cadastrarUsuario(nome, email, password, "true")
        .then(() => {

            return cy.request({
                method: 'POST',
                url: '/login',
                body: {
                    email,
                    password
                }
            });

        }).then((response) => {

            expect(response.status).to.equal(200);
            return response.body.authorization;

        });

});

Cypress.Commands.add('cadastrarProduto', (token, nome, preco, descricao, quantidade) => {
    return cy.request({
        method: 'POST',
        url: '/produtos',
        headers: {
            authorization: token
        },
        body: {
            nome,
            preco,
            descricao,
            quantidade
        },
        failOnStatusCode: false
    });
});