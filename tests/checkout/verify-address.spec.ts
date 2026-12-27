import { test } from '../../src/fixtures/test';
import { buildSignupPayload } from '../../src/data/user-factory';
import { deleteAccountIfNeeded } from '../../src/utils/account-api';

test('Test Case 23: Verify address details in checkout page', async ({
    request,
    homePage,
    header,
    loginSignupPage,
    signupPage,
    accountCreatedPage,
    accountDeletedPage,
    productsPage,
    cartModal,
    cartPage,
    checkoutPage,
}) => {
    const user = buildSignupPayload();
    let accountCreated = false;
    let accountDeleted = false;

    try {
        await test.step('Navigate to url and verify home page is visible', async () => {
            await homePage.open();
            await homePage.expectLoaded();
        });

        await test.step("Click 'Signup / Login' button", async () => {
            await header.gotoSignupLogin();
        });

        await test.step('Fill all details in Signup and create account', async () => {
            await loginSignupPage.expectSignupFormVisible();
            await loginSignupPage.startSignup(user.name, user.email);
            await signupPage.expectLoaded();
            await signupPage.fillAccount(user);
            await signupPage.submit();
            accountCreated = true;
        });

        await test.step("Verify 'ACCOUNT CREATED!' and click 'Continue' button", async () => {
            await accountCreatedPage.expectLoaded();
            await accountCreatedPage.continue();
        });

        await test.step("Verify 'Logged in as username' at top", async () => {
            await header.expectLoggedInAs(user.name);
        });

        await test.step('Add products to cart', async () => {
            await header.gotoProducts();
            await productsPage.expectAllProductsVisible();
            await productsPage.addProductByIndex(0);
            await cartModal.continue();
        });

        await test.step("Click 'Cart' button and verify cart page is displayed", async () => {
            await header.gotoCart();
            await cartPage.expectLoaded();
        });

        await test.step("Click 'Proceed To Checkout' button", async () => {
            await cartPage.proceedToCheckout();
            await checkoutPage.expectLoaded();
        });

        await test.step('Verify delivery address matches registration details', async () => {
            await checkoutPage.expectDeliveryAddress(user);
        });

        await test.step('Verify billing address matches registration details', async () => {
            await checkoutPage.expectBillingAddress(user);
        });

        await test.step("Click 'Delete Account' and verify 'ACCOUNT DELETED!'", async () => {
            await header.deleteAccount();
            await accountDeletedPage.expectLoaded();
            await accountDeletedPage.continue();
            accountDeleted = true;
        });
    } finally {
        await deleteAccountIfNeeded(
            request,
            user,
            accountCreated && !accountDeleted,
        );
    }
});
