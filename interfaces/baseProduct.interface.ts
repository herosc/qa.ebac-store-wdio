import { ClothesColor, ClothesSize } from "../enums/products.enum";

export interface IClothesProduct {
    productName: string;
    productValue: string;
    productSize: ClothesSize;
    productColor: ClothesColor;
}