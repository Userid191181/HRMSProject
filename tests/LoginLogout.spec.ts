import {test} from '@playwright/test'
import { general } from '../lib/General'

test('TC001Testing', async({page})=>{
//Actual test steps
//creating object of general as all the methods are present in general
const genobj=new general(page);
await genobj.openApplication();
await genobj.login();
await genobj.addNewEmployee();
await genobj.logout();
});