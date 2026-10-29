import { Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(path: string = '') {
    await this.page.goto(path);
  }

  async setTestStatus(status: 'passed' | 'failed', remark: string) {
    try {
      await this.page.evaluate(
        (_) => {},
        `lambdatest_action: ${JSON.stringify({
          action: 'setTestStatus',
          arguments: { status, remark },
        })}`
      );
      await this.page.waitForTimeout(1000);
    } catch {
      // Ignored
    }
  }
}