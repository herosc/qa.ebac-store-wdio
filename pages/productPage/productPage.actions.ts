import { IClothesProduct } from "../../interfaces/baseProduct.interface";
import ProductPageInteractions from "./productPage.interactions";

export default class ProductPageActions {
    private productPageInteractions = new ProductPageInteractions;

    public async chooseProductAndAddToCart (productData: IClothesProduct){
        await this.productPageInteractions.selectItemSize(productData);
        await this.productPageInteractions.selectItemColor(productData);
        await this.productPageInteractions.clickBtnAddToCart();
        await this.productPageInteractions.clickBtnSeeCart();
    }
}