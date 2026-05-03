
/**
 * Define elementos para a página Minha Conta.
 */

export default class MyAccountPageElements {

    public get textWelcomeMessage () {return $(`//p[contains(., "Olá")]`);}  
    public get btnOpenSearch() {return $('button[data-target^="#searchformshow-"]');}
    public get inputSearch() {return $('input[name="s"]');}
    public get btnSubmitSearch() {return $('.button-search');}
}