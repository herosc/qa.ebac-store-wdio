import CartPageInteractions from "./cartPage.interactions";

export default class CartPageActions {
    private cartPageInteractions = new CartPageInteractions;

    public async confirmPurchase(){
        await this.cartPageInteractions.clickButtonCompletePurchase();
    }

    public async increaseProductQuantity(){
        await this.cartPageInteractions.clickButtonQuantityPlus();
    }
}