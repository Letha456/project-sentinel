import { mergeTests } from '@playwright/test';
import { createBdd, test as bddTest } from 'playwright-bdd';
import { test as shopTest } from '../testSetUps/testSetUp';

// Joins your own setup (pages, users, baskets) with the Gherkin tool.
// `order` lets one step remember the order number for a later step.
export const test = mergeTests(bddTest, shopTest).extend<{ order: { number: string } }>({
  order: async ({}, use) => { await use({ number: '' }); },
});

export const { Given, When, Then } = createBdd(test);
