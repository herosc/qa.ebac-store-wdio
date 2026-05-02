import { IClothesProduct } from "../../interfaces/baseProduct.interface";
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

    public async clickBtnOpenSearch () {
        await this.myAccountPageElements.btnOpenSearch.waitForDisplayed();
        await this.myAccountPageElements.btnOpenSearch.click();
    }

    public async sendTextToInputSearch (productData: IClothesProduct) {
        await this.myAccountPageElements.inputSearch.waitForDisplayed();
        await this.myAccountPageElements.inputSearch.setValue(productData.productName);
    }

    public async clickBtnSubmitSearch () {
        await this.myAccountPageElements.btnSubmitSearch.waitForDisplayed();
        await this.myAccountPageElements.btnSubmitSearch.click();
    }
}