import { test } from '../../src/fixtures/test';
import { buildSignupPayload } from '../../src/data/user-factory';
import { createAccount, deleteAccount } from '../../src/utils/account-api';

test('Test Case 20: Search Products and Verify Cart After Login', async ({
    request,
    homePage,
    header,
    productsPage,
    cartModal,
    cartPage,
    loginSignupPage,
}) => {
    const searchTerm = 'Blue Top';
    const user = buildSignupPayload();
    await createAccount(request, user);

    try {
        let productNames: string[] = [];

        await test.step('Navigate to url and verify home page is visible', async () => {
            await homePage.open();
            await homePage.expectLoaded();
        });

        await test.step("Click on 'Products' button and verify ALL PRODUCTS page", async () => {
            await header.gotoProducts();
            await productsPage.expectAllProductsVisible();
        });

        await test.step('Search product and verify SEARCHED PRODUCTS are visible', async () => {
            await productsPage.search(searchTerm);
            await productsPage.expectSearchResultsVisible();
            productNames = await productsPage.getVisibleProductNames();
        });

        await test.step('Add searched products to cart', async () => {
            for (let i = 0; i < productNames.length; i += 1) {
                await productsPage.addProductByIndex(i);
                await cartModal.continue();
            }
        });

        await test.step("Click 'Cart' button and verify searched products are in cart", async () => {
            await header.gotoCart();
            await cartPage.expectLoaded();
            await cartPage.expectProducts(productNames);
        });

        await test.step("Click 'Signup / Login' and submit login details", async () => {
            await header.gotoSignupLogin();
            await loginSignupPage.expectLoginFormVisible();
            await loginSignupPage.login(user.email, user.password);
            await header.expectLoggedInAs(user.name);
        });

        await test.step('Go to Cart page again and verify products remain in cart after login', async () => {
            await header.gotoCart();
            await cartPage.expectLoaded();
            await cartPage.expectProducts(productNames);
        });
    } finally {
        await deleteAccount(request, user.email, user.password);
    }
});
