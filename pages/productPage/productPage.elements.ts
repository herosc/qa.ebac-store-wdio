export default class ProductPageElements {

    public get itemSize() {return (size: string) => $(`li[data-value="${size}"]`);}
    public get itemColor() {return (color: string) => $(`li[data-value="${color}"]`);}
}