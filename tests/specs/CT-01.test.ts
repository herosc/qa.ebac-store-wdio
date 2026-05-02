import { browser } from '@wdio/globals';
import { describe, it } from 'mocha';
import { homePageActions } from '../../utils/constants';

describe('[CT-01] - Login page', async () => {
  
    it('should execute successfully', async () => {
        await browser.url(process.env.BASE_URL);
        
        await homePageActions.openMyAccountMenu();
        await browser.pause(3000);

    });
});