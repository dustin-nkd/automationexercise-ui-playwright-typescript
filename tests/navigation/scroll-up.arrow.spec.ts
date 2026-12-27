import { test } from '../../src/fixtures/test';

test("Test Case 25: Verify Scroll Up using 'Arrow' button and Scroll Down functionality", async ({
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

    await test.step('Click on arrow at bottom right side to move upward', async () => {
        await homePage.scrollUpWithArrow();
    });

    await test.step('Verify page is scrolled up and hero heading is visible on screen', async () => {
        await homePage.expectHeroTextVisible();
    });
});
