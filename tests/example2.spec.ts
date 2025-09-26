import { test, expect, Page } from '@playwright/test';
import envBaseUrl from '../utils/environmentBaseUrl';
import HomePage from '../pages/home-page';

let homePage: HomePage;



test.beforeEach(async ({page})=>{
    await page.goto(envBaseUrl.production.home);
    homePage = new HomePage(page);
});

async function clickGetStarted(page:Page) {
    await homePage.clickGetStarted();

}

test.describe('Playwright website', ()=>{

        test('has title', async ({ page }) => {
    
    // Expect a title "to contain" a substring.
    await homePage.assertPageTitle();
    });

});


test('get started link', async ({ page }) => {
  
  // Click the get started link.
  await clickGetStarted(page)

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('check Java page', async({page})=>{

  await clickGetStarted(page);

  await page.getByRole('button', {name:'Node.js'}).hover();

  await page.getByText('Java', {exact: true}).click();

  await expect(page).toHaveURL('https://playwright.dev/java/docs/intro');
  await expect(page.getByText('Installing Playwright', {exact:true})).not.toBeVisible();

  const javaDescription = `laywright is distributed as a set of Maven modules. The easiest way to use it is to add one dependency to your project's pom.xml as described below. If you're not familiar with Maven please refer to its documentation.`;

  await expect(page.getByText(javaDescription)).toBeVisible();
})


test('check the color of names', async({page})=>{
  
  const element =page.locator(`//a/*[text()='Playwright']`);
  const colorBefore = await element.evaluate(
    (el) => getComputedStyle(el).color
  );
  await element.hover();
  const colorAfter = await element.evaluate(
    (el) => getComputedStyle(el).color
  );

  expect(colorAfter).not.toBe(colorBefore);
})
