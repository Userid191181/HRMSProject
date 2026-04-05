import {test} from '@playwright/test';
import {general} from "../lib/General";

test('Delete Emp', async({page})=>{
const obj=new general(page);
await obj.openApplication();
await obj.login();
await obj.addNewEmployee();
await obj.deleteNewEmployee();
});