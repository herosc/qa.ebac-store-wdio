import { IClothesProduct } from "../../interfaces/baseProduct.interface";
import OrderPageIntractions from "./orderPage.interactions";

export default class OrderPageQuestions {
    private orderPageInteractions = new OrderPageIntractions;

    public async isThePurchaseInformationCorrect(productData: IClothesProduct){
        const displayedProductName = await this.orderPageInteractions.getTextProductName();
        const displayedProductPrice = await this.orderPageInteractions.getTextProductPrice();
        
        await expect(displayedProductName).toContain(productData.productName);
        await expect(displayedProductPrice).toContain(productData.productValue);
    }

    public async isThePaymentMethodCorrect(expectedPaymentMethod: string) {
        const displayedPaymentMethod = await this.orderPageInteractions.getTextPaymentMethod();
        await expect(displayedPaymentMethod).toContain(expectedPaymentMethod);
    }

    public async isTheOrderSuccessMessageCorrect(expectedMessage: string) {
        const displayedOrderSuccessMessage = await this.orderPageInteractions.getTextOrderSuccess();
        await expect(displayedOrderSuccessMessage).toBe(expectedMessage);
    }
}