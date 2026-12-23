import { test, expect } from '@playwright/test';


//=================================================User navigates to the login page=================================================
test('user navigates to the login page from the dashboard', async ({ page, context, baseURL }) => {

 await context.addCookies([
    { name: 'welcomebanner_status', value: 'dismiss', url: baseURL! },
    { name: 'cookieconsent_status', value: 'dismiss', url: baseURL! },
  ]);

  await page.goto('/#/');
  await page.locator('#navbarAccount').click();      
  await page.locator('#navbarLoginButton').click(); 

  await expect(page).toHaveURL('/#/login');         
 // await expect(page.locator('#email')).toBeVisible();
});