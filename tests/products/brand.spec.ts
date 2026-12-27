import { test } from '../../src/fixtures/test';

test('Test Case 19: View & Cart Brand Products', async ({
    homePage,
    header,
    productsPage,
    sidebar,
    brandProductsPage,
}) => {
    await test.step('Navigate to url and verify home page is visible', async () => {
        await homePage.open();
        await homePage.expectLoaded();
    });

    await test.step("Click on 'Products' button", async () => {
        await header.gotoProducts();
        await productsPage.expectAllProductsVisible();
    });

    await test.step('Verify that Brands are visible on left side bar', async () => {
        await sidebar.expectBrandsVisible();
    });

    await test.step("Click on 'Polo' brand link", async () => {
        await sidebar.selectBrand('Polo');
    });

    await test.step('Verify user is navigated to Polo brand page and products are displayed', async () => {
        await brandProductsPage.expectLoaded('Polo');
    });

    await test.step("Click on 'H&M' brand link", async () => {
        await sidebar.selectBrand('H&M');
    });

    await test.step('Verify user is navigated to H&M brand page and products are displayed', async () => {
        await brandProductsPage.expectLoaded('H&M');
    });
});
