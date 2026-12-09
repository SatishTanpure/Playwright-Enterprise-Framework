
import { expect, Locator, Page } from '@playwright/test';

export class BasePage {

    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Navigate to URL
    async navigateTo(url: string): Promise<void> {
        await this.page.goto(url);
    }

    // Enter data into input fields
    async inputData(locator: Locator, value: string): Promise<void> {
        await locator.fill(value);
    }

    // Click element
    async clickElement(locator: Locator): Promise<void> {
        await locator.click();
    }

    // Select checkbox or radio button
    async selectCheckboxOrRadio(locator: Locator): Promise<void> {
        await locator.check();
    }

    // Uncheck checkbox
    async uncheckCheckbox(locator: Locator): Promise<void> {
        await locator.uncheck();
    }

    // Retrieve UI text
    async getText(locator: Locator): Promise<string> {
        return await locator.innerText();
    }

    // Verify UI text
    async verifyText(locator: Locator, expectedText: string): Promise<void> {
        await expect(locator).toHaveText(expectedText);
    }

    // Retrieve input value
    async getInputValue(locator: Locator): Promise<string> {
        return await locator.inputValue();
    }

    // Select dropdown by value, index or label
    async selectDropdownValue(locator: Locator, byType: 'value' | 'index' | 'label', option: string | number): Promise<void> {
        switch (byType) {
            case 'value':
                await locator.selectOption({value: String(option)});
                break;

            case 'index':
                await locator.selectOption({ index: Number(option)});
                break;

            case 'label':
                await locator.selectOption({label: String(option)});
                break;

            default:
                throw new Error(`Incorrect selection type: ${byType}`);
        }
    }

    // Verify element visibility
    async verifyElementVisible(locator: Locator): Promise<void> {
        await expect(locator).toBeVisible();
    }
}
