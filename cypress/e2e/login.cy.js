describe('Проверка авторизации', function () {

   it('Верный логин и верный пароль', function () {
        cy.visit('https://login.qa.studio/');  // зашла на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // проверяю цвет кнопки восст пароль
        cy.get('#mail').type('user_login'); // ввела верный логин
        cy.get('#pass').type('user_password'); // ввела верный пароль
        cy.get('#loginButton').click(); // нажала войти
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); // текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // есть крестик и он виден для пользователя
    })




   it('Верный логин и НЕверный пароль', function () {
        cy.visit('https://login.qa.studio/'); // зашла на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // проверяю цвет кнопки восст пароль
        cy.get('#mail').type('user_login'); // ввела верный логин
        cy.get('#pass').type('user_password'); // ввела НЕверный пароль
        cy.get('#loginButton').click(); // нажала войти
        cy.get('#messageHeader').contains('Такого логина или пароля нет'); // проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); // текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // есть крестик и он виден для пользователя
    })




 it('Проверка что в логине есть @', function () {
        cy.visit('https://login.qa.studio/'); // зашла на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // проверяю цвет кнопки восст пароль
        cy.get('#mail').type('user_login'); // ввела логин без @
        cy.get('#pass').type('user_password'); // ввела верный пароль
        cy.get('#loginButton').click(); // нажала войти
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); // проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); // текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // есть крестик и он виден для пользователя
    })




  it('Проверка восстановления пароля', function () {
        cy.visit('https://login.qa.studio/'); // зашла на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); // проверяю цвет кнопки восст пароль
        cy.get('#forgotEmailButton').click(); // нажимаю восстановить пароль
        cy.get('#mailForgot').type('user_login'); // ввожу почту для восстановления
        cy.get('#restoreEmailButton').click(); // нажала отправить код
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); // проверяю, что после авторизации вижу текст
        cy.get('#messageHeader').should('be.visible'); // текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // есть крестик и он виден для пользователя
    })


})
