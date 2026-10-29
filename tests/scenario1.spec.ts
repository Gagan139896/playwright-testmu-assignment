import { test, expect } from '@playwright/test';
import { SimpleFormPage } from '../pages/simpleFormPage';

test('Test Scenario 1: Validate Simple Form Demo message input', async ({ page }) => {
  const simpleFormPage = new SimpleFormPage(page);

  try {
    // Step 1: Open TestMu AI Selenium Playground
    await simpleFormPage.navigateTo();

    // Step 2: Click "Simple Form Demo"
    await simpleFormPage.openSimpleFormDemo();

    // Step 3: Validate that the URL contains "simple-form-demo"
    await expect(page).toHaveURL(/.*simple-form-demo/);

    // Step 4: Create a variable for a string value
    const customMessage = 'Welcome to TestMu AI';

    // Step 5: Use this variable to enter values in the "Enter Message" text box
    await simpleFormPage.enterUserMessage(customMessage);

    // Step 6 & 7: Click "Get Checked Value" and assert message
    await expect(async () => {
      await simpleFormPage.clickGetCheckedValue();
      await expect(simpleFormPage.displayedMessage).toHaveText(customMessage);
    }).toPass({ timeout: 10000 });

    // Mark test status as passed on cloud dashboard
    await simpleFormPage.setTestStatus('passed', 'Test Scenario 1 passed successfully');
  } catch (error) {
    await simpleFormPage.setTestStatus('failed', (error as Error).message);
    throw error;
  }
});