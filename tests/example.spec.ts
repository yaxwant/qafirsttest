import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
test.describe("Login Page Test",()=>{
  test("Success Login Test",async({page})=>{
    const loginpage = new LoginPage(page);
    await loginpage.goto();
    await loginpage.Login("admin@cafe.com","admin123");
    await loginpage.expectDashboard();
})
test("Wrong email",async({page})=>{
  const loginpage = new LoginPage(page);
  await loginpage.goto();
  await loginpage.Login("asdasda@asdasd.csa","admin123");
  await loginpage.expect_wrong_credentials();
})
});
