Playwright 101 Certification - TestMu AI

An end-to-end automated test suite built with Playwright (TypeScript) following the Page Object Model (POM) design pattern. This project executes cross-browser, cross-OS test scenarios locally and on the LambdaTest Cloud Grid.

🛠️ Tech Stack

Language: TypeScript

Testing Framework: Playwright Test

Design Pattern: Page Object Model (POM)

Cloud Testing Grid: LambdaTest Selenium Playground (via CDP WebSocket)

Browsers & Platforms Tested:

Google Chrome on Windows 10 (lambdatest-win-chrome)

Mozilla Firefox on macOS Sonoma (lambdatest-mac-firefox)

Chromium (Local execution)

📁 Project Structure

playwright-testmu-assignment/
│
├── pages/                          # Page Object Model (POM) Locators & Actions
│   ├── simpleFormPage.ts           # Simple Form Demo interactions
│   ├── dragDropSliderPage.ts       # Drag & Drop Slider interactions
│   └── inputFormPage.ts            # Input Form Submit interactions & validations
│
├── tests/                          # Playwright Test Specs
│   ├── scenario1.spec.ts           # Scenario 1: Validate simple message input
│   ├── scenario2.spec.ts           # Scenario 2: Validate slider range drag to 95
│   └── scenario3.spec.ts           # Scenario 3: Form submission & native validation
│
├── .env                            # Environment credentials (excluded in .gitignore)
├── .gitignore                      # Git ignore file
├── package.json                    # Project dependencies and test scripts
├── playwright.config.ts            # Playwright multi-project & cloud configuration
└── README.md                       # Complete Project Documentation


🎯 Test Scenarios Covered

1. Test Scenario 1: Simple Form Demo

Navigates to the LambdaTest Selenium Playground.

Accesses the Simple Form Demo section.

Verifies URL contains simple-form-demo.

Enters a custom string into the user message field.

Clicks Get Checked Value.

Asserts that the displayed output string exactly matches the entered input.

2. Test Scenario 2: Drag & Drop Slider

Navigates to Drag & Drop Sliders.

Selects the slider whose default value is 15.

Drags/moves the slider until the range value reaches exactly 95.

Asserts that the range output element displays 95.

3. Test Scenario 3: Input Form Submit & Validation

Navigates to the Input Form Submit demo.

Submits the empty form to trigger browser validation.

Asserts native HTML5 validation message: "Please fill out this field.".

Fills all mandatory fields (Name, Email, Password, Company, Website, City, Address 1, Address 2, State, Zip Code).

Selects "United States" from the country dropdown.

Submits the form and asserts the confirmation message: "Thanks for contacting us, we will get back to you shortly.".

⚙️ Prerequisites

Node.js (v18 or higher recommended)

npm (v9 or higher)

Active LambdaTest Account Credentials (LT_USERNAME and LT_ACCESS_KEY)

🚀 Setup & Installation

Clone the repository:

git clone https://github.com/<your-username>/playwright-testmu-assignment.git
cd playwright-testmu-assignment


Install project dependencies:

npm install


Configure Environment Variables:
Create a .env file in the root directory:

LT_USERNAME=your_lambdatest_username
LT_ACCESS_KEY=your_lambdatest_access_key


🧪 Test Execution

Run Tests Locally (Chromium)

npx playwright test --project=local-chromium


Run All Scenarios on LambdaTest Cloud (Cross-Browser & Cross-OS)

npx playwright test --project=lambdatest-win-chrome --project=lambdatest-mac-firefox


Run Individual Scenarios on LambdaTest

Scenario 1:

npx playwright test tests/scenario1.spec.ts --project=lambdatest-win-chrome --project=lambdatest-mac-firefox


Scenario 2:

npx playwright test tests/scenario2.spec.ts --project=lambdatest-win-chrome --project=lambdatest-mac-firefox


Scenario 3:

npx playwright test tests/scenario3.spec.ts --project=lambdatest-win-chrome --project=lambdatest-mac-firefox


📊 Test Reports & Logs

Playwright HTML Report:

npx playwright show-report


LambdaTest Automation Dashboard:
View full test execution videos, console logs, network waterfalls, and commands on the LambdaTest Dashboard.