import MyAccountPageElements from "./myAccountPage.elements";

/**
 * Métodos para interações com os elemtnos presentes na página Minha Conta.
 */

export default class MyAccountPageInteractions {
    private myAccountPageElements = new MyAccountPageElements;

    public async getTextWelcomeMessage () {
        const welcomeMessage = await this.myAccountPageElements.textWelcomeMessage.getText();
        await this.myAccountPageElements.textWelcomeMessage.waitForDisplayed();
        return welcomeMessage;
    }  
}