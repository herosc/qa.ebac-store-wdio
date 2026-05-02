import HomePageInteractions from "./homePage.interactions";

/**
 * Define ações para a Home Page.
 */

export default class HomePageActions {
    private homePageInteractions = new HomePageInteractions;

    public async openMyAccountMenu (){
        await this.homePageInteractions.clickIconUserMyAccount();
        await this.homePageInteractions.clickTextMyAccount()
    }
}
