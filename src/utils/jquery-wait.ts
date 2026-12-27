import { type Page } from '@playwright/test';

type JQueryLike = {
    _data?: (
        element: Element | null,
        key: string,
    ) => Record<string, unknown[]> | undefined;
};

// Automation Exercise binds some form/cart handlers with jQuery at the bottom
// of the document; clicking before they attach triggers native navigation or no-ops.
export async function waitForJQueryEvent(
    page: Page,
    selector: string,
    eventName: string,
): Promise<void> {
    await page.waitForFunction(
        ({ sel, evt }) => {
            const element = document.querySelector(sel);
            const jq = (window as unknown as { $?: JQueryLike }).$;
            const handlers = element
                ? jq?._data?.(element, 'events')?.[evt]
                : undefined;
            return Boolean(handlers && handlers.length > 0);
        },
        { sel: selector, evt: eventName },
    );
}
