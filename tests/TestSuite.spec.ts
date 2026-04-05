import {test} from '@playwright/test'
import { general } from '../lib/General';

test.describe('Test Suite Execution', ()=>{

test('Add Emp', async({page})=>{
const obj=new general(page);
await obj.openApplication();
await obj.login();
await obj.addNewEmployee();
await obj.logout();
});

test('Edit Emp', async({page})=>{
const obj=new general(page);
await obj.openApplication();
await obj.login();
await obj.addNewEmployee();
await obj.editNewEmployee();
});

test('Delete Emp', async({page})=>{
const obj=new general(page);
await obj.openApplication();
await obj.login();
await obj.addNewEmployee();
await obj.deleteNewEmployee();
});})