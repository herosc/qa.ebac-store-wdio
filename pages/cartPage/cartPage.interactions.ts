import CartPageElements from "./cartPage.elements";

export default class CartPageInteractions {
    private cartPageElements = new CartPageElements;

   public async clickButtonCompletePurchase () {
        await this.cartPageElements.buttonCompletePurchase.scrollIntoView();
        await this.cartPageElements.buttonCompletePurchase.click();
    }

    public async clickButtonQuantityPlus () {
        await this.cartPageElements.buttonQuantityPlus.waitForDisplayed();
        await this.cartPageElements.buttonQuantityPlus.click();
    }
}