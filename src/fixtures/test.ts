import { test as base, expect } from '@playwright/test';
import { Footer } from '../components/footer';
import { Header } from '../components/header';
import { Sidebar } from '../components/sidebar';
import { HomePage } from '../pages/home-page';
import { attachAdsBlocker } from '../utils/ads-blocker';
import { LoginSignupPage } from '../pages/login-signup-page';
import { SignupPage } from '../pages/signup-page';
import { AccountCreatedPage } from '../pages/account-created-page';
import { AccountDeletedPage } from '../pages/account-deleted-page';
import { ContactUsPage } from '../pages/contact-us-page';
import { TestCasesPage } from '../pages/test-cases-page';
import { ProductDetailPage } from '../pages/product-detail-page';
import { ProductsPage } from '../pages/products-page';
import { CategoryProductsPage } from '../pages/category-products-page';
import { BrandProductsPage } from '../pages/brand-products-page';
import { CartModal } from '../components/cart-modal';
import { CartPage } from '../pages/cart-page';
import { CheckoutPage } from '../pages/checkout-page';
import { PaymentPage } from '../pages/payment-page';

type AppFixtures = {
    header: Header;
    footer: Footer;
    sidebar: Sidebar;
    homePage: HomePage;
    loginSignupPage: LoginSignupPage;
    signupPage: SignupPage;
    accountCreatedPage: AccountCreatedPage;
    accountDeletedPage: AccountDeletedPage;
    contactUsPage: ContactUsPage;
    testCasesPage: TestCasesPage;
    productDetailPage: ProductDetailPage;
    productsPage: ProductsPage;
    categoryProductsPage: CategoryProductsPage;
    brandProductsPage: BrandProductsPage;
    cartModal: CartModal;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    paymentPage: PaymentPage;
};

export const test = base.extend<AppFixtures>({
    page: async ({ page }, use) => {
        await attachAdsBlocker(page);
        page.on('dialog', async (dialog) => {
            await dialog.accept();
        });
        await use(page);
    },

    header: async ({ page }, use) => {
        await use(new Header(page));
    },

    footer: async ({ page }, use) => {
        await use(new Footer(page));
    },

    sidebar: async ({ page }, use) => {
        await use(new Sidebar(page));
    },

    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    loginSignupPage: async ({ page }, use) => {
        await use(new LoginSignupPage(page));
    },

    signupPage: async ({ page }, use) => {
        await use(new SignupPage(page));
    },

    accountCreatedPage: async ({ page }, use) => {
        await use(new AccountCreatedPage(page));
    },

    accountDeletedPage: async ({ page }, use) => {
        await use(new AccountDeletedPage(page));
    },

    contactUsPage: async ({ page }, use) => {
        await use(new ContactUsPage(page));
    },

    testCasesPage: async ({ page }, use) => {
        await use(new TestCasesPage(page));
    },

    productDetailPage: async ({ page }, use) => {
        await use(new ProductDetailPage(page));
    },

    productsPage: async ({ page }, use) => {
        await use(new ProductsPage(page));
    },

    categoryProductsPage: async ({ page }, use) => {
        await use(new CategoryProductsPage(page));
    },

    brandProductsPage: async ({ page }, use) => {
        await use(new BrandProductsPage(page));
    },

    cartModal: async ({ page }, use) => {
        await use(new CartModal(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },

    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },

    paymentPage: async ({ page }, use) => {
        await use(new PaymentPage(page));
    },
});

export { expect };
