import { browser } from '@wdio/globals';
import { describe, it } from 'mocha';
import { homePageActions, loginPageActions } from '../../utils/constants';
import { ct01 } from '../../data/globalLogin.data';

describe('[CT-01] - Login page', async () => {
  
    it('should execute successfully', async () => {
        await browser.url(process.env.BASE_URL);
        
        await homePageActions.openMyAccountMenu();
        await loginPageActions.login(ct01.login);
        await browser.pause(3000);

    });
});