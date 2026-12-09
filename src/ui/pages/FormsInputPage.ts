import {expect, Locator, Page} from '@playwright/test'
import { BasePage } from '../base/BasePage.ts';

export class FormInputPage extends BasePage{
         
     readonly formInputsButton: Locator;
     readonly userNameInput : Locator;
     readonly passwordInput : Locator;
     readonly emailInput : Locator;

     constructor(page: Page){
           super(page);
           this.formInputsButton = page.locator("xpath=//button[normalize-space()='Forms & Inputs']");
           this.userNameInput = page.getByTestId("username-input");
           this.passwordInput = page.locator("#password");
           this.emailInput = page.locator("#email")
     }

      async clickFormPageTab(){
            this.formInputsButton.click();
      }

      async validateFormFields(){
           await expect(this.userNameInput).toBeEditable();
           await expect(this.passwordInput).toBeVisible();
           await expect(this.emailInput).toBeVisible()
      }

      async enterFromData(username: string, password: string, email: string){
               await this.userNameInput.fill(username);
               await  this.passwordInput.fill(password);
               await this.emailInput.fill(email);
      }

}