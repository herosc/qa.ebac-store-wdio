import { IClothesProduct } from "../../interfaces/baseProduct.interface";
import MyAccountPageInteractions from "./myAccountPage.interactions";

export default class MyAccountPageActions {
    private myAccountPageInteractions = new MyAccountPageInteractions;

    public async searchForClothe ( productData: IClothesProduct ) {
        await this.myAccountPageInteractions.clickBtnOpenSearch();
        await this.myAccountPageInteractions.sendTextToInputSearch(productData);
        await this.myAccountPageInteractions.clickBtnSubmitSearch();
    }
}