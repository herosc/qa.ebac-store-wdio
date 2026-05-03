import { describe, it } from "mocha";
import { cartPageActions, checkoutPageActions, homePageActions, loginPageActions, myAccountPageActions, orderPageQuestions, productPageActions } from "../../../utils/constants";
import { ct02Data } from "../../../data/purchase/purchase.data";

describe ('[CT-02] - Validate if the user can finish a purchase successfully', async () => {
    
    it('Should be able to finish a purchase successfully', async () => {
        await browser.url(process.env.BASE_URL);

        await homePageActions.openMyAccountMenu();
        await loginPageActions.login(ct02Data.login);
        await myAccountPageActions.searchForClothe(ct02Data.productData);
        await productPageActions.chooseProductAndAddToCart(ct02Data.productData);
        await cartPageActions.increaseProductQuantity()
        await cartPageActions.confirmPurchase();
        await checkoutPageActions.placeOrderAndCheckout();
        await orderPageQuestions.isTheOrderSuccessMessageCorrect(ct02Data.expect.message);
        await orderPageQuestions.isThePaymentMethodCorrect(ct02Data.expect.paymentMethod);
        await orderPageQuestions.isThePurchaseInformationCorrect(ct02Data.productData);
    });
})