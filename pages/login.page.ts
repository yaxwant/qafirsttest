import { Page,Locator,expect } from "@playwright/test";
export class LoginPage{
    readonly page:Page;
    readonly emailInput:Locator;
    readonly passwordInput:Locator;
    readonly loginButton:Locator;

    constructor(page:Page){
        this.page = page;
        this.emailInput = this.page.getByPlaceholder("Email");
        this.passwordInput = this.page.getByPlaceholder("Password");
        this.loginButton = this.page.getByRole("button",{name:"Sign In"});
    }

    async goto(){
        await this.page.goto("/login",{waitUntil:"domcontentloaded"});
    }

    async Login(email:string,password:string){
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    async expectDashboard(){
        await expect(this.page).toHaveURL("/admin");
    }
    async expect_wrong_credentials(){
        await expect(this.page.getByText("Request failed with status code 401")).toBeVisible();
    }

}