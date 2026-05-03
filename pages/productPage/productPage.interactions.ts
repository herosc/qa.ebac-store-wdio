import { IClothesProduct } from "../../interfaces/baseProduct.interface";
import ProductPageElements from "./productPage.elements";

export default class ProductPageInteractions {
    private productPageElements = new ProductPageElements;

    public async selectItemSize (productData: IClothesProduct){
        await this.productPageElements.itemSize(productData.productSize).waitForDisplayed();
        await this.productPageElements.itemSize(productData.productSize).click();
    }

    public async selectItemColor (productData: IClothesProduct){
        await this.productPageElements.itemColor(productData.productColor).waitForDisplayed();
        await this.productPageElements.itemColor(productData.productColor).click();
    }

    public async clickBtnAddToCart (){
        await this.productPageElements.btnAddToCart.waitForDisplayed();
        await this.productPageElements.btnAddToCart.click();
    }

    public async clickBtnSeeCart (){
        await this.productPageElements.btnSeeCart.waitForDisplayed();
        await this.productPageElements.btnSeeCart.click();
    }
}