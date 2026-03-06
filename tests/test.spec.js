// @ts-check
import {expect, test} from '@playwright/test';

// Utils
import {getBorder, getColors, getOutline, getPadding} from './utils';

test.beforeEach(async ({page}) => {
  await page.goto('/');
});

test('Default State', async ({page}) => {
  // Arrange
  const button = page.locator('button');

  // Act
  const style = await button.evaluate(el => getComputedStyle(el));

  // Assert
  // -- the element box model
  const actualBorder = getBorder(style);
  const actualPadding = getPadding(style);

  // -- the element colors
  const actualColors = getColors(style);

  const expectedBorder = {
    width: 0,
    style: 'solid',
  }

  const expectedPadding = {
    left: 12,
    right: 12,
    top: 8,
    bottom: 8,
  }

  const expectedColors = {
    background: '#5b21b6',
    border: '#e5e7eb',
    outline: '#f5f3ff',
    text: '#f5f3ff',
  }

  expect(actualBorder).toStrictEqual(expectedBorder);
  expect(actualPadding).toStrictEqual(expectedPadding);
  expect(actualColors).toStrictEqual(expectedColors);
});

test('Hover State', async ({page}) => {
  // Arrange
  const button = page.locator('button');

  // Act
  await button.hover();
  const style = await button.evaluate(el => getComputedStyle(el));

  // Assert
  const actualColors = getColors(style);
  const expectedColors = {
    background: '#6d28d9',
    border: '#e5e7eb',
    outline: '#f5f3ff',
    text: '#f5f3ff',
  }

  expect(actualColors).toStrictEqual(expectedColors);
});

test('Active State', async ({page}) => {
  // Arrange
  const button = page.locator('button');

  // Act
  await button.hover();
  await page.mouse.down({
    button: 'left',
  });
  const style = await button.evaluate(el => getComputedStyle(el));

  // Assert
  const actualColors = getColors(style);
  const expectedColors = {
    background: '#4c1d95',
    border: '#e5e7eb',
    outline: '#f5f3ff',
    text: '#f5f3ff',
  }

  expect(actualColors).toStrictEqual(expectedColors);
});

test('Focus State', async ({page}) => {
  // Arrange
  const button = page.locator('button');

  // Act
  await button.focus();
  const style = await button.evaluate(el => getComputedStyle(el));

  // Assert
  const actualColors = getColors(style);
  const expectedColors = {
    background: '#5b21b6',
    border: '#e5e7eb',
    outline: '#c084fc',
    text: '#f5f3ff',
  }

  const actualOutline = getOutline(style);
  const expectedOutline = {
    width: 2,
    offset: 2,
  }

  expect(actualColors).toStrictEqual(expectedColors);
  expect(actualOutline).toStrictEqual(expectedOutline);
});

test('Disabled State', async ({page}) => {
  // Arrange
  const button = page.locator('button');

  // Act
  await button.click();
  const style = await button.evaluate(el => getComputedStyle(el));

  // Assert
  const actualColors = getColors(style);
  const expectedColors = {
    background: '#334155',
    border: '#e5e7eb',
    outline: '#64748b',
    text: '#64748b',
  }

  expect(actualColors).toStrictEqual(expectedColors);
});
