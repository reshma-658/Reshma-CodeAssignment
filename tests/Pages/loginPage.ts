import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly invalidEmailerror: Locator;
  readonly invalidCredentionals: Locator;
  readonly LoginSuccess: Locator;
  

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#loginBtn');
    this.invalidEmailerror = page.locator('#email-helper-text');
    this.invalidCredentionals = page.locator("//div[@class='MuiAlert-message css-zioonp-MuiAlert-message']");
    this.LoginSuccess = page.locator("//h1[normalize-space()='Dashboard']")
  }

  async goto() {
    await this.page.goto('http://localhost:5173/login');
  }

  async enterEmail(email: string) {
    await this.emailInput.fill(email);
    await this.emailInput.blur(); // trigger validation
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
    await this.passwordInput.blur();
  }

  async login(email: string, password: string) {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.loginButton.click();
  }

    async InvalidEmaillogin(email: string, password: string) {
    await this.enterEmail(email);
    await this.enterPassword(password);
  }

  async isLoginButtonEnabled() {
    return await this.loginButton.isEnabled();
  }

  async trimEmail(email: string) {
  const trimmedEmail = email.trim();
  await this.emailInput.fill(trimmedEmail);
 }
   async trimPass(pass: string) {
  const trimmedPass = pass.trim();
  await this.passwordInput.fill(trimmedPass);
 }
  async trimpassword(password: string) {
  const trimmedEmail = password.trim();
  await this.page.fill('#email', trimmedEmail);
  await this.page.locator('#email').blur(); // trigger validation
 }

  async getInvaldEmail() {
    return await this.invalidEmailerror.textContent();
  }

  async getInvaldcredentiaols() {
    return await this.invalidCredentionals.textContent();
  }
}

