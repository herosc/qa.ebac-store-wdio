import CartPageActions from "../pages/cartPage/cartPage.actions";
import CheckoutPageActions from "../pages/checkoutPage/checkoutPage.actions";
import HomePageActions from "../pages/homePage/homePage.actions";
import LoginPageActions from "../pages/loginPage/loginPage.actions";
import MyAccountPageQuestions from "../pages/myAccountPage/myAccountPage.questions";
import ProductPageActions from "../pages/productPage/productPage.actions";


export const homePageActions = new HomePageActions();
export const loginPageActions = new LoginPageActions();
export const productPageActions = new ProductPageActions();
export const cartPageActions = new CartPageActions();
export const checkoutPageActions = new CheckoutPageActions();

export const myAccountPageQuestions = new MyAccountPageQuestions();