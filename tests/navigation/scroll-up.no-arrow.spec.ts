import { test } from '../../src/fixtures/test';

test("Test Case 26: Verify Scroll Up without 'Arrow' button and Scroll Down functionality", async ({
    homePage,
    footer,
}) => {
    await test.step('Navigate to url and verify home page is visible', async () => {
        await homePage.open();
        await homePage.expectLoaded();
    });

    await test.step('Scroll down page to bottom', async () => {
        await homePage.scrollToBottom();
    });

    await test.step("Verify 'SUBSCRIPTION' is visible", async () => {
        await footer.expectSubscriptionVisible();
    });

    await test.step('Scroll up page to top', async () => {
        await homePage.scrollToTop();
    });

    await test.step('Verify page is scrolled up and hero heading is visible on screen', async () => {
        await homePage.expectHeroTextVisible();
    });
});
