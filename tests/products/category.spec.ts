import { test } from '../../src/fixtures/test';

test('Test Case 18: View Category Products', async ({
    homePage,
    sidebar,
    categoryProductsPage,
}) => {
    await test.step('Navigate to url and verify home page is visible', async () => {
        await homePage.open();
        await homePage.expectLoaded();
    });

    await test.step('Verify that categories are visible on left side bar', async () => {
        await sidebar.expectCategoriesVisible();
    });

    await test.step("Click on 'Women' category and select 'Tops' sub-category", async () => {
        await sidebar.selectCategory('Women', 'Tops');
    });

    await test.step("Verify category page displays 'WOMEN - TOPS PRODUCTS'", async () => {
        await categoryProductsPage.expectLoaded('Women - Tops Products');
    });

    await test.step("Select 'Tshirts' sub-category under 'Men' category", async () => {
        await sidebar.selectCategory('Men', 'Tshirts');
    });

    await test.step('Verify user is navigated to Men category page', async () => {
        await categoryProductsPage.expectLoaded('Men - Tshirts Products');
    });
});
