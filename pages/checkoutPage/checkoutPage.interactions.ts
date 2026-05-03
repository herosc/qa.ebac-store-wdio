import CheckoutPageElements from "./checkoutPage.elements";

export default class CheckoutPageInteractions {
    private checkoutPageElements = new CheckoutPageElements;

    public async clickRadioPaymentCashOnDelivery () {
        await this.checkoutPageElements.radioPaymentCashOnDelivery.scrollIntoView();
        await this.checkoutPageElements.radioPaymentCashOnDelivery.click();
    }

    public async clickCheckboxTerms () {
        await this.checkoutPageElements.checkboxTerms.waitForDisplayed();
        await this.checkoutPageElements.checkboxTerms.click();
    }

    public async clickButtonPlaceOrder () {
        await this.checkoutPageElements.buttonPlaceOrder.waitForDisplayed();
        await this.checkoutPageElements.buttonPlaceOrder.click();
    }
}