import { expect, type Locator, type Page } from '@playwright/test';
import { type SignupPayload } from '../data/types';

export class CheckoutPage {
    readonly addressDetailsHeading: Locator;
    readonly reviewOrderHeading: Locator;
    readonly deliveryAddress: Locator;
    readonly billingAddress: Locator;
    readonly commentInput: Locator;
    readonly placeOrderLink: Locator;

    constructor(private readonly page: Page) {
        this.addressDetailsHeading = page.getByRole('heading', {
            name: 'Address Details',
        });
        this.reviewOrderHeading = page.getByRole('heading', {
            name: 'Review Your Order',
        });
        this.deliveryAddress = page.locator('#address_delivery');
        this.billingAddress = page.locator('#address_invoice');
        this.commentInput = page.locator('textarea[name="message"]');
        this.placeOrderLink = page.getByRole('link', { name: 'Place Order' });
    }

    async expectLoaded(): Promise<void> {
        await expect(this.page).toHaveURL(/\/checkout\/?$/);
        await expect(this.addressDetailsHeading).toBeVisible();
        await expect(this.reviewOrderHeading).toBeVisible();
    }

    private async expectAddressBlock(
        block: Locator,
        user: SignupPayload,
    ): Promise<void> {
        const { address } = user;
        const fullName = `${user.title}. ${address.firstName} ${address.lastName}`;
        const cityStateZip = `${address.city} ${address.state} ${address.zipcode}`;

        await expect(block).toBeVisible();
        await expect(block).toContainText(fullName);
        await expect(block).toContainText(address.company);
        await expect(block).toContainText(address.address1);
        await expect(block).toContainText(address.address2);
        await expect(block).toContainText(cityStateZip);
        await expect(block).toContainText(address.country);
        await expect(block).toContainText(address.mobileNumber);
    }

    async expectAddressDetails(user: SignupPayload): Promise<void> {
        await this.expectAddressBlock(this.deliveryAddress, user);
        await this.expectAddressBlock(this.billingAddress, user);
    }

    async expectDeliveryAddress(user: SignupPayload): Promise<void> {
        await this.expectAddressBlock(this.deliveryAddress, user);
    }

    async expectBillingAddress(user: SignupPayload): Promise<void> {
        await this.expectAddressBlock(this.billingAddress, user);
    }

    async placeOrder(comment: string): Promise<void> {
        await this.commentInput.fill(comment);
        await this.placeOrderLink.click();
    }
}
