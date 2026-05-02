import HomePageElements from "./homePage.elements";

/**
 * Métodos para interações com os elemtnos presentes na homepage.
 */

export default class HomePageInteractions {
    private homepageElements = new HomePageElements;

    public async clickIconUserMyAccount () {
        await this.homepageElements.iconUserMyAccount.waitForDisplayed();
        await this.homepageElements.iconUserMyAccount.click();
    }

    public async clickTextMyAccount () {
        await this.homepageElements.textMyAccount.waitForDisplayed();
        await this.homepageElements.textMyAccount.click();
    }

}