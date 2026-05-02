import MyAccountPageInteractions from "./myAccountPage.interactions";

export default class MyAccountPageQuestions {
    private myAccountPageInteractions = new MyAccountPageInteractions;

    public async isTheWelcomeMessageCorrect (expectedMessage: string) {
        const welcomeMessage = await this.myAccountPageInteractions.getTextWelcomeMessage();
        await expect(welcomeMessage).toBe(expectedMessage)
    }
}