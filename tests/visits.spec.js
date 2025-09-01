import { test,expect } from "@playwright/test";
test('zigzag',async({page})=>{


    await page.goto("https://int.zigzag.lk/collections/dresses");

   await page.getByText('Sort:').click();
  await page.locator('span').filter({ hasText: 'Alphabetically, Z-A' }).click();
  await page.pause();
});

