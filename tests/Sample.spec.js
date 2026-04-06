import { test, expect } from '@playwright/test';
const fs = require('fs');
const path = require('path');

test("My first test", async ({page}) => {
  const testName = 'My first test';
  try {
    expect(12).toBe(12);
    global.testResults.push({testName, status: 'Passed', reason: '', screenshotPath: '' });
  } catch (error) {
    const screenshotPath = path.join('screenshots', `${testName}-${Date.now()}.png`);
    await page.screenshot({ path: screenshotPath });
    global.testResults.push({testName, status: 'Failed', reason: error.message, screenshotPath });
  }
});

test("My second test", async ({page}) => {
  const testName = 'My second test';
  try {
    expect(100).toBe(100);
    global.testResults.push({testName, status: 'Passed', reason: '', screenshotPath: '' });
  } catch (error) {
    const screenshotPath = path.join('screenshots', `${testName}-${Date.now()}.png`);
    await page.screenshot({ path: screenshotPath });
    global.testResults.push({testName, status: 'Failed', reason: error.message, screenshotPath });
  }
});

test.skip("My third test", async ({page}) => {
  const testName = 'My third test';
  try {
    expect(2.0).toBe(2.0);
    global.testResults.push({testName, status: 'Passed', reason: '', screenshotPath: '' });
  } catch (error) {
    const screenshotPath = path.join('screenshots', `${testName}-${Date.now()}.png`);
    await page.screenshot({ path: screenshotPath });
    global.testResults.push({testName, status: 'Failed', reason: error.message, screenshotPath });
  }
});

test("My fourth test", async ({page}) => {
  const testName = 'My fourth test';
  try {
    expect("Manohar jangid").toContain("Manohar");
    global.testResults.push({testName, status: 'Passed', reason: '', screenshotPath: '' });
  } catch (error) {
    const screenshotPath = path.join('screenshots', `${testName}-${Date.now()}.png`);
    await page.screenshot({ path: screenshotPath });
    global.testResults.push({testName, status: 'Failed', reason: error.message, screenshotPath });
  }
});

test("My fifth test", async ({page}) => {
  const testName = 'My fifth test';
  try {
    expect("Manohar Jangid".includes("Jangid")).toBeTruthy();
    global.testResults.push({testName, status: 'Passed', reason: '', screenshotPath: '' });
  } catch (error) {
    const screenshotPath = path.join('screenshots', `${testName}-${Date.now()}.png`);
    await page.screenshot({ path: screenshotPath });
    global.testResults.push({testName, status: 'Failed', reason: error.message, screenshotPath });
  }
});

// Save results after all tests
const resultsJson = path.join('test-results', 'results.json');
fs.mkdirSync(path.dirname(resultsJson), { recursive: true });
fs.writeFileSync(resultsJson, JSON.stringify(global.testResults || [], null, 2));
console.log(`Saved ${ (global.testResults || []).length } test results to ${resultsJson}`);
