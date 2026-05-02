import { ClothesColor, ClothesSize } from "../../enums/products.enum";
import { loginData } from "../globalLogin.data";

export const ct02Data = {
    login: {
        email: loginData.ct02.email,
        password: loginData.ct02.password
    },
    expect: {
        productName: 'Ingrid Running Jacket',
        productPrice: 'R$84,00',
        productSize: ClothesSize.MEDIUM,
        productColor: ClothesColor.RED
    }
}