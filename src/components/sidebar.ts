import { expect, type Locator, type Page } from '@playwright/test';

export type CategoryParent = 'Women' | 'Men' | 'Kids';

export class Sidebar {
    readonly categoriesHeading: Locator;
    readonly brandsHeading: Locator;
    readonly accordion: Locator;
    readonly brandsContainer: Locator;

    constructor(private readonly page: Page) {
        this.categoriesHeading = page.getByRole('heading', {
            name: 'Category',
        });
        this.brandsHeading = page.getByRole('heading', { name: 'Brands' });
        this.accordion = page.locator('#accordian');
        this.brandsContainer = page.locator('.brands_products');
    }

    async expectCategoriesVisible(): Promise<void> {
        await expect(this.categoriesHeading).toBeVisible();
        await expect(this.accordion).toBeVisible();
    }

    async expectBrandsVisible(): Promise<void> {
        await expect(this.brandsHeading).toBeVisible();
        await expect(this.brandsContainer).toBeVisible();
    }

    async selectCategory(
        parent: CategoryParent,
        subCategory: string,
    ): Promise<void> {
        const group = this.page.locator(`#${parent}`);
        const subLink = group.getByRole('link', {
            name: subCategory,
            exact: true,
        });

        if (!(await subLink.isVisible())) {
            await this.accordion.locator(`a[href="#${parent}"]`).click();
        }
        await expect(subLink).toBeVisible();
        await subLink.click();
    }

    async selectBrand(brandName: string): Promise<void> {
        const brandLink = this.brandsContainer
            .locator('.brands-name')
            .getByRole('link', { name: brandName });
        await brandLink.click();
    }
}
