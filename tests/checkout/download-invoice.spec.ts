import { test } from '../../src/fixtures/test';
import {
    buildPaymentDetails,
    buildSignupPayload,
} from '../../src/data/user-factory';
import { deleteAccountIfNeeded } from '../../src/utils/account-api';

test('Test Case 24: Download Invoice after purchase order', async ({
    request,
    homePage,
    header,
    productsPage,
    cartModal,
    cartPage,
    loginSignupPage,
    signupPage,
    accountCreatedPage,
    accountDeletedPage,
    checkoutPage,
    paymentPage,
}) => {
    const user = buildSignupPayload();
    const payment = buildPaymentDetails({ nameOnCard: user.name });
    let accountCreated = false;
    let accountDeleted = false;

    try {
        await test.step('Navigate to url and verify home page is visible', async () => {
            await homePage.open();
            await homePage.expectLoaded();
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

        await test.step("Click 'Proceed To Checkout' and then 'Register / Login'", async () => {
            await cartPage.proceedToCheckout();
            await cartPage.goToRegisterLoginFromCheckoutModal();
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

        await test.step("Click 'Cart' button and 'Proceed To Checkout'", async () => {
            await header.gotoCart();
            await cartPage.expectLoaded();
            await cartPage.proceedToCheckout();
        });

        await test.step('Verify Address Details and Review Your Order', async () => {
            await checkoutPage.expectLoaded();
            await checkoutPage.expectAddressDetails(user);
        });

        await test.step("Enter description in comment text area and click 'Place Order'", async () => {
            await checkoutPage.placeOrder(
                'Order placed to verify invoice download.',
            );
        });

        await test.step('Enter payment details and click Pay and Confirm Order', async () => {
            await paymentPage.expectLoaded();
            await paymentPage.fillPayment(payment);
            await paymentPage.submit();
        });

        await test.step('Verify order has been placed successfully', async () => {
            await paymentPage.expectOrderPlaced();
        });

        await test.step("Click 'Download Invoice' and verify invoice is downloaded", async () => {
            await paymentPage.downloadInvoice();
        });

        await test.step("Click 'Continue' button", async () => {
            await paymentPage.continue();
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
