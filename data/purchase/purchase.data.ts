import { ClothesColor, ClothesSize } from "../../enums/products.enum";
import { loginData } from "../globalLogin.data";

export const ct02Data = {
    login: {
        email: loginData.ct02.email,
        password: loginData.ct02.password
    },
    productData: {
        productName: 'Ingrid Running Jacket',
        productValue: 'R$168,00',
        productSize: ClothesSize.MEDIUM,
        productColor: ClothesColor.RED
    },
    expect: {
        message: 'Obrigado. Seu pedido foi recebido.',
        paymentMethod: 'Pagamento na entrega',
    }
}