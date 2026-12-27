import { expect, type Locator, type Page } from '@playwright/test';

function escapeRegExp(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export class CategoryProductsPage {
    readonly heading: Locator;
    readonly productCards: Locator;

    constructor(private readonly page: Page) {
        this.heading = page.locator('h2.title.text-center');
        this.productCards = page.locator(
            '.features_items .product-image-wrapper',
        );
    }

    async expectLoaded(expectedHeading: string): Promise<void> {
        await expect(this.page).toHaveURL(/\/category_products\/\d+/);
        await expect(this.heading).toHaveText(
            new RegExp(`^\\s*${escapeRegExp(expectedHeading)}\\s*$`, 'i'),
        );
        await expect(this.productCards.first()).toBeVisible();
    }
}
