import CheckoutPageInteractions from "./checkoutPage.interactions";

export default class CheckoutPageActions {
    private checkoutPageInteractions = new CheckoutPageInteractions;

    public async placeOrderAndCheckout(){
        await this.checkoutPageInteractions.clickRadioPaymentCashOnDelivery();
        await this.checkoutPageInteractions.clickCheckboxTerms();
        await this.checkoutPageInteractions.clickButtonPlaceOrder();
    }
}