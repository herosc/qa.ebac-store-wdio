import { ILoginData } from "../../interfaces/login.interface";
import LoginPageInteractions from "./loginPage.interactions";

/**
 * Define ações para a página de Login.
 */

export default class LoginPageActions {
    private loginPageInteractions = new LoginPageInteractions;

    public async login(loginData: ILoginData){
        await this.loginPageInteractions.sendKeysEmail(loginData.email);
        await this.loginPageInteractions.sendKeysPassword(loginData.password);
        await this.loginPageInteractions.clickButtonLogin();
    }
}