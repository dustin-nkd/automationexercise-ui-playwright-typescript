import { expect, type Locator, type Page } from '@playwright/test';

function escapeRegExp(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export class BrandProductsPage {
    readonly heading: Locator;
    readonly productCards: Locator;

    constructor(private readonly page: Page) {
        this.heading = page.locator('h2.title.text-center');
        this.productCards = page.locator(
            '.features_items .product-image-wrapper',
        );
    }

    async expectLoaded(brandName: string): Promise<void> {
        await expect(this.page).toHaveURL(/\/brand_products\//);
        await expect(this.heading).toHaveText(
            new RegExp(
                `^\\s*Brand - ${escapeRegExp(brandName)} Products\\s*$`,
                'i',
            ),
        );
        await expect(this.productCards.first()).toBeVisible();
    }
}
