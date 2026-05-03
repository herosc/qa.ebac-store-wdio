import CartPageActions from "../pages/cartPage/cartPage.actions";
import HomePageActions from "../pages/homePage/homePage.actions";
import LoginPageActions from "../pages/loginPage/loginPage.actions";
import MyAccountPageQuestions from "../pages/myAccountPage/myAccountPage.questions";
import ProductPageActions from "../pages/productPage/productPage.actions";


export const homePageActions = new HomePageActions();
export const loginPageActions = new LoginPageActions();
export const productPageActions = new ProductPageActions();
export const cartPageActions = new CartPageActions();

export const myAccountPageQuestions = new MyAccountPageQuestions();