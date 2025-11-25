import { test, expect } from '../fixtures/testFixtures';
import loginData from '../test-data/loginData.json';

test.describe('Login Flow', () => {

  // Positive tests
  for (const user of loginData.validUsers) {
    test(`Successful login for ${user.email}`, async ({ loginPage, page }) => {
      await loginPage.goto();
      await loginPage.login(user.email, user.password);
    
      // Validate redirect
      await expect(page).toHaveURL('http://localhost:5173/dashboard');
      await expect(loginPage.LoginSuccess).toHaveText('Dashboard');

      //Validate session cookie
      const cookies = await page.context().cookies();
      console.log(cookies);
      //expect(cookies.length).toBeGreaterThan(0);
    });
  }

 // Email format validation
 for (const user of loginData.invalidEmails) {
    test(`Failed login for invalid  ${user.email}`, async ({ loginPage, page }) => {
  
    await loginPage.goto();
    await loginPage.InvalidEmaillogin(user.email, user.password);

     if (!user.email.includes('@') || !user.password.trim()) {
    expect(await loginPage.getInvaldEmail()).toContain('Invalid email');
    expect(await loginPage.isLoginButtonEnabled()).toBeFalsy();
    }
  });
}

  // Whitespace trimming
  test('Whitespace is trimmed from inputs', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.trimEmail('   valid_user@example.com ');
    await loginPage.trimPass('   validPass123   ');

    await loginPage.loginButton.click();
    await expect(loginPage.LoginSuccess).toHaveText('Dashboard');
  });

 // Negative tests
  for (const user of loginData.invalidUsers) {
    test(`Failed login for ${user.email}`, async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(user.email, user.password);

      // Error message shown
      expect(await loginPage.getInvaldcredentiaols()).toContain('Invalid credentials');

      // Login button disabled if inputs invalid

    });
  }
});
