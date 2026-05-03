import OrderPageElements from "./orderPage.elements";

export default class OrderPageIntractions {
    private orderPageElements = new OrderPageElements;

    public async getTextOrderSuccess() {
        await this.orderPageElements.labelOrderSuccess.waitForDisplayed();
        return await this.orderPageElements.labelOrderSuccess.getText();
    }

    public async getTextProductName() {
        await this.orderPageElements.labelProductName.waitForDisplayed();
        return await this.orderPageElements.labelProductName.getText();
    }

    public async getTextProductPrice() {
        await this.orderPageElements.labelProductPrice.waitForDisplayed();
        return await this.orderPageElements.labelProductPrice.getText();
    }

    public async getTextPaymentMethod() {
        await this.orderPageElements.labelPaymentMethod.waitForDisplayed();
        return await this.orderPageElements.labelPaymentMethod.getText();
    }
}