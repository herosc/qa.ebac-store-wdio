import { browser } from '@wdio/globals';
import { describe, it } from 'mocha';
import { ct01Data } from '../../../data/myAccountPage/myAccountPage.data';
import { homePageActions, loginPageActions, myAccountPageQuestions } from '../../../utils/constants';


describe('[CT-01] - User should be able to Log in and view their Welcome message', async () => {
  
    it('Validate the welcome message', async () => {
        await browser.url(process.env.BASE_URL);
        
        await homePageActions.openMyAccountMenu();
        await loginPageActions.login(ct01Data.login);
        await myAccountPageQuestions.isTheWelcomeMessageCorrect(ct01Data.expect.welcomeMessage)

    });
})