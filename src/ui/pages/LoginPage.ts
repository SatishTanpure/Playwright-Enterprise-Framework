import { Locator, Page, expect } from '@playwright/test'
import { BasePage } from '../base/BasePage.ts'
import { promises } from 'node:dns';

export class LoginPage extends BasePage {

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);

        this.usernameInput = page.locator('#loginUsername');
        this.passwordInput = page.locator('#loginPassword');
        this.loginButton = page.getByRole('button', { name: 'Sign in' });
        this.errorMessage = page.locator('#loginError');
    }

    // Enter usernme and password and click on login button
    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    // Enter Username
    async enterUsername(username: string): Promise<void> {
        await expect(this.usernameInput).toBeVisible();
        await this.usernameInput.fill(username);
    }

    // Enter password
    async enterPassword(password: string): Promise<void> {
        await expect(this.passwordInput).toBeVisible();
        await this.passwordInput.fill(password);
    }

    // Click on Login Button
    async loginClick(): Promise<void> {
        await this.loginButton.click();
    }

    // Validate Error message
    async validateErrorMessage(errorMessge: string): Promise<void> {
        await expect(this.errorMessage).toHaveText(errorMessge);
    }

    // Verify login page is visible
    async isLoginPageVisible(): Promise<boolean> {
        return await this.usernameInput.isVisible()
            && await this.passwordInput.isVisible();
    }

    // Verify error message is visible
    async isErrorMessageVisible(): Promise<boolean> {
        return this.errorMessage.isVisible();
    }

    // get error message text
    async getErrorMessageText(): Promise<string | null> {
        return this.errorMessage.textContent();
    }

}