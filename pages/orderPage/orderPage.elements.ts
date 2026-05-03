export default class OrderPageElements {

    public get labelOrderSuccess() {return $('.woocommerce-thankyou-order-received');}
    public get labelProductName() {return $('.product-name a');}
    public get labelProductPrice() {return $('.woocommerce-order-overview__total strong');}
    public get labelPaymentMethod() {return $('.woocommerce-order-overview__payment-method strong');}
    
}