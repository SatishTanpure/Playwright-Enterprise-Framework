import { Page } from '@playwright/test'

export class BasePage {

    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateTo(Url: string): Promise<void> {
        this.page.goto(Url);
    }
}