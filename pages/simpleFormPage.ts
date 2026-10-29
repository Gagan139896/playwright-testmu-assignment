import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class SimpleFormPage extends BasePage {
  // Strategy 1: Role-based locator
  readonly simpleFormLink: Locator;

  // Strategy 2: Placeholder-based locator
  readonly messageInput: Locator;

  // Strategy 3: CSS ID selector
  readonly getCheckedValueBtn: Locator;

  // Strategy 4: XPath locator
  readonly displayedMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.simpleFormLink = page.getByRole('link', { name: 'Simple Form Demo' });
    this.messageInput = page.getByPlaceholder('Please enter your Message');
    this.getCheckedValueBtn = page.locator('button#showInput');
    this.displayedMessage = page.locator('xpath=//p[@id="message"]');
  }

  async openSimpleFormDemo() {
    await this.simpleFormLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async enterUserMessage(text: string) {
    await this.messageInput.waitFor({ state: 'visible' });
    await this.messageInput.fill(text);
  }

  async clickGetCheckedValue() {
    await this.getCheckedValueBtn.waitFor({ state: 'visible' });
    await this.getCheckedValueBtn.click();
  }
}