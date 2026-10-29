import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class SliderPage extends BasePage {
  // Strategy 1: Role-based locator
  readonly slidersLink: Locator;

  // Strategy 2: XPath locator targeting range input in slider3 container
  readonly slider15: Locator;

  // Strategy 3: CSS ID selector for output display
  readonly rangeOutput: Locator;

  constructor(page: Page) {
    super(page);
    this.slidersLink = page.getByRole('link', { name: 'Drag & Drop Sliders' });
    this.slider15 = page.locator('xpath=//div[@id="slider3"]//input[@type="range"]');
    this.rangeOutput = page.locator('#rangeSuccess');
  }

  async openSliderDemo() {
    await this.slidersLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async dragSliderToValue(targetValue: number) {
    await this.slider15.waitFor({ state: 'visible' });

    // Step 1: Perform visual mouse drag action for video capture
    const box = await this.slider15.boundingBox();
    if (box) {
      await this.page.mouse.move(box.x + box.width * 0.15, box.y + box.height / 2);
      await this.page.mouse.down();
      await this.page.mouse.move(box.x + box.width * 0.93, box.y + box.height / 2, { steps: 8 });
      await this.page.mouse.up();
    }

    // Step 2: Focus the slider and use keyboard arrow keys for 100% exact target match
    await this.slider15.focus();

    let currentVal = await this.rangeOutput.textContent();
    while (currentVal && parseInt(currentVal.trim(), 10) < targetValue) {
      await this.slider15.press('ArrowRight');
      currentVal = await this.rangeOutput.textContent();
    }
    while (currentVal && parseInt(currentVal.trim(), 10) > targetValue) {
      await this.slider15.press('ArrowLeft');
      currentVal = await this.rangeOutput.textContent();
    }
  }
}