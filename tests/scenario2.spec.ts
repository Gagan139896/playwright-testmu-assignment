import { test, expect } from '@playwright/test';
import { SliderPage } from '../pages/sliderPage';

test('Test Scenario 2: Drag and drop slider to 95 and validate output', async ({ page }) => {
  const sliderPage = new SliderPage(page);

  try {
    // Step 1: Open the playground page and click "Drag & Drop Sliders"
    await sliderPage.navigateTo();
    await sliderPage.openSliderDemo();

    // Step 2: Select slider "Default value 15" and drag to make it 95, validating range shows 95
    await sliderPage.dragSliderToValue(95);
    await expect(sliderPage.rangeOutput).toHaveText('95');

    // Mark test status as passed on cloud dashboard
    await sliderPage.setTestStatus('passed', 'Test Scenario 2 passed successfully');
  } catch (error) {
    await sliderPage.setTestStatus('failed', (error as Error).message);
    throw error;
  }
});