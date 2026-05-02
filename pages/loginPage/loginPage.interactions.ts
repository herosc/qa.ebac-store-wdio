import LoginPageElements from "./loginPage.elements";

/**
 * Métodos para interações com os elemntos presentes na página de Login.
 */

export default class LoginPageInteractions {
    private loginPageElements = new LoginPageElements;

    public async sendKeysEmail (email: string){
        await this.loginPageElements.inputUsername.waitForDisplayed();
        await this.loginPageElements.inputUsername.setValue(email);
    }

    public async sendKeysPassword (password: string){
        await this.loginPageElements.inputPassword.waitForDisplayed();
        await this.loginPageElements.inputPassword.setValue(password);
    }

    public async clickButtonLogin () {
        await this.loginPageElements.buttonLogin.waitForDisplayed();
        await this.loginPageElements.buttonLogin.click();
    }

}