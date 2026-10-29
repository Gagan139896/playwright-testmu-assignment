import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export interface FormData {
  name: string;
  email: string;
  password: string;
  company: string;
  website: string;
  country: string;
  city: string;
  address1: string;
  address2: string;
  state: string;
  zipCode: string;
}

export class InputFormPage extends BasePage {
  // Strategy 1: Role-based locators
  readonly inputFormLink: Locator;
  readonly submitBtn: Locator;

  // Strategy 2: CSS ID selectors
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly companyInput: Locator;
  readonly websiteInput: Locator;
  readonly cityInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;

  // Strategy 3: CSS Attribute selector
  readonly countryDropdown: Locator;

  // Strategy 4: CSS Class selector
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.inputFormLink = page.getByRole('link', { name: 'Input Form Submit' });
    this.submitBtn = page.getByRole('button', { name: 'Submit' });

    this.nameInput = page.locator('#name');
    this.emailInput = page.locator('#inputEmail4');
    this.passwordInput = page.locator('#inputPassword4');
    this.companyInput = page.locator('#company');
    this.websiteInput = page.locator('#websitename');
    this.cityInput = page.locator('#inputCity');
    this.address1Input = page.locator('#inputAddress1');
    this.address2Input = page.locator('#inputAddress2');
    this.stateInput = page.locator('#inputState');
    this.zipCodeInput = page.locator('#inputZip');

    this.countryDropdown = page.locator('select[name="country"]');
    this.successMessage = page.locator('.success-msg');
  }

  async openInputFormDemo() {
    await this.inputFormLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickSubmit() {
    await this.submitBtn.click();
  }

  async fillForm(data: FormData) {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
    await this.companyInput.fill(data.company);
    await this.websiteInput.fill(data.website);
    await this.countryDropdown.selectOption({ label: data.country });
    await this.cityInput.fill(data.city);
    await this.address1Input.fill(data.address1);
    await this.address2Input.fill(data.address2);
    await this.stateInput.fill(data.state);
    await this.zipCodeInput.fill(data.zipCode);
  }

  async scrollToSuccessMessage() {
    await this.successMessage.waitFor({ state: 'visible' });
    await this.successMessage.scrollIntoViewIfNeeded();
  }
}