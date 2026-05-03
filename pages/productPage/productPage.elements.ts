export default class ProductPageElements {

    public get itemSize() {return (size: string) => $(`li[data-value="${size}"]`);}
    public get itemColor() {return (color: string) => $(`li[data-value="${color}"]`);}
    public get btnAddToCart() {return $('.single_add_to_cart_button');}
    public get btnSeeCart() {return $('.button.wc-forward');}
}