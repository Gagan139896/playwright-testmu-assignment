import { test, expect } from '@playwright/test';
import { InputFormPage } from '../pages/inputFormPage';

test('Test Scenario 3: Form validation and submission check', async ({ page }) => {
  const inputFormPage = new InputFormPage(page);

  try {
    // Step 1: Open the playground page and click "Input Form Submit"
    await inputFormPage.navigateTo();
    await inputFormPage.openInputFormDemo();

    // Step 2: Click "Submit" without filling in any information in the form
    await inputFormPage.clickSubmit();

    // Step 3: Assert native HTML5 "Please fill out this field" validation error
    const validationMessage = await inputFormPage.nameInput.evaluate(
      (element: HTMLInputElement) => element.validationMessage
    );
    expect(validationMessage).toBeTruthy();
    expect(validationMessage.toLowerCase()).toContain('fill');

    // Step 4 & 5: Fill in details and select Country "United States" by text
    await inputFormPage.fillForm({
      name: 'Test Candidate',
      email: 'candidate@testmu.com',
      password: 'SecurePassword123!',
      company: 'TestMu AI QA Labs',
      website: 'https://testmuai.com',
      country: 'United States',
      city: 'San Jose',
      address1: '123 Tech Boulevard',
      address2: 'Suite 200',
      state: 'California',
      zipCode: '95112',
    });

    // Step 6: Click "Submit"
    await inputFormPage.clickSubmit();

    // Scroll to success message so it is visually visible on screen/video
    await inputFormPage.scrollToSuccessMessage();

    // Step 7: Validate the success message on screen
    await expect(inputFormPage.successMessage).toHaveText(
      'Thanks for contacting us, we will get back to you shortly.'
    );

    // Mark test status as passed on cloud dashboard
    await inputFormPage.setTestStatus('passed', 'Test Scenario 3 passed successfully');
  } catch (error) {
    await inputFormPage.setTestStatus('failed', (error as Error).message);
    throw error;
  }
});