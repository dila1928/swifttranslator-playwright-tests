# SwiftTranslator Sinhala Translation – Playwright Automation Project

##  Project Overview
This project is an **end-to-end automated test suite** built using **Playwright (JavaScript)** to validate the functionality, accuracy, and UI behavior of the **SwiftTranslator Sinhala Translation Web Application**.

The automation covers:
-Positive functional translation scenarios
-Negative and edge case scenarios
 -UI real-time translation behavior


## Test Scope

###  Functional Test Cases
- Simple daily sentences
- Compound sentences
- Questions and requests
- Commands and greetings
- Informal and slang language
- English words mixed with Singlish
- Technical terms (Facebook, SMS, project, salary)
- Currency, dates, punctuation
- Paragraph-level translation
- Future, positive, and negative sentence forms

### Negative Test Cases
- Missing spaces
- Random keyboard input
- URLs
- Uppercase Singlish
- Mixed Sinhala + Singlish
- Leading and trailing spaces
- Full English sentences

###  UI Test Case
- Real-time Sinhala output updates while typing

---

##  Tech Stack
- **Playwright**
- **JavaScript (Node.js)**
- **Playwright Test Runner**
- **Chromium Browser**

---

## Project Structure
playwright-sinhala-translator/
│
├── tests/
│ └── translator.spec.js
│
├── playwright.config.js
├── package.json
├── README.md
└── node_modules/


---

## ⚙️ Prerequisites
Make sure you have the following installed:

- Node.js (v16 or later)
- npm or yarn
- Google Chrome / Chromium

---

## Installation & Setup

1. Clone the repository:
bash
git clone <your-repo-url>
cd playwright-sinhala-translator

## Install dependencies:
npm install

## Install Playwright browsers:
npx playwright install

## Run all tests:
npx playwright test

## Run tests with UI (headed mode)
npx playwright test --headed

## npx playwright show-report:
npx playwright show-report
