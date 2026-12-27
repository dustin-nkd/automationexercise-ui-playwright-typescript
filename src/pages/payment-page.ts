import { expect, type Locator, type Page } from '@playwright/test';
import { type PaymentDetails } from '../data/types';

export class PaymentPage {
    readonly nameOnCardInput: Locator;
    readonly cardNumberInput: Locator;
    readonly cvcInput: Locator;
    readonly expiryMonthInput: Locator;
    readonly expiryYearInput: Locator;
    readonly payButton: Locator;
    readonly orderPlacedHeading: Locator;
    readonly orderConfirmedText: Locator;
    readonly downloadInvoiceLink: Locator;
    readonly continueButton: Locator;

    constructor(private readonly page: Page) {
        this.nameOnCardInput = page.locator('[data-qa="name-on-card"]');
        this.cardNumberInput = page.locator('[data-qa="card-number"]');
        this.cvcInput = page.locator('[data-qa="cvc"]');
        this.expiryMonthInput = page.locator('[data-qa="expiry-month"]');
        this.expiryYearInput = page.locator('[data-qa="expiry-year"]');
        this.payButton = page.locator('[data-qa="pay-button"]');
        this.orderPlacedHeading = page.locator('[data-qa="order-placed"]');
        this.orderConfirmedText = page.getByText(
            'Congratulations! Your order has been confirmed!',
        );
        this.downloadInvoiceLink = page.getByRole('link', {
            name: 'Download Invoice',
        });
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    async expectLoaded(): Promise<void> {
        await expect(this.page).toHaveURL(/\/payment\/?$/);
        await expect(this.nameOnCardInput).toBeVisible();
    }

    async fillPayment(payment: PaymentDetails): Promise<void> {
        await this.nameOnCardInput.fill(payment.nameOnCard);
        await this.cardNumberInput.fill(payment.cardNumber);
        await this.cvcInput.fill(payment.cvc);
        await this.expiryMonthInput.fill(payment.expiryMonth);
        await this.expiryYearInput.fill(payment.expiryYear);
    }

    async submit(): Promise<void> {
        await this.payButton.click();
    }

    async expectOrderPlaced(): Promise<void> {
        await expect(this.page).toHaveURL(/\/payment_done\/\d+/);
        await expect(this.orderPlacedHeading).toBeVisible();
        await expect(this.orderConfirmedText).toBeVisible();
    }

    async downloadInvoice(): Promise<void> {
        const downloadPromise = this.page.waitForEvent('download');
        await this.downloadInvoiceLink.click();
        const download = await downloadPromise;

        expect(await download.failure()).toBeNull();
        expect(download.suggestedFilename()).toMatch(/invoice/i);
    }

    async continue(): Promise<void> {
        await this.continueButton.click();
    }
}
