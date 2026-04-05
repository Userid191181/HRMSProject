import {test} from '@playwright/test'
import {allure} from 'allure-playwright'
test('allure Report ', async({page})=>{
await allure.step('Step 1:OpenApplication', async () =>{
    await page.goto('https://ctcorphyd.com/SureshIT/login.php');
});

await allure.step('Step 2:Enter Username', async () =>{
    await page.locator("//input[@name='txtUserName']").fill("sureshit");
});

await allure.step('Step 3:Enter Password', async () =>{
    await page.locator("//input[@name='txtPassword']").fill("sureshit");
});

await allure.step('Step 4:Click login button', async () =>{
    await page.locator("//input[@name='Submit']").click();
});

await allure.step('Step 5:Click logout link', async () =>{
    await page.locator("//a[text()='Logout']").click();
});

})