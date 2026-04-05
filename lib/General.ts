import { global } from "./Global";
import {expect} from "@playwright/test";

export class general extends global{
/*******Funcitons or Reusable components**********/
/*******Come up with User Defined methods******/
/**********login*******/

async openApplication()
{
    await this.page.goto(this.url);
    console.log("Application is opened");
}

async login()
{
    await this.page.locator(this.textbox_loginname).fill(this.username);
    await this.page.locator(this.textbox_password).fill(this.password);
    await this.page.locator(this.button_login).click();
    console.log("Application is logged in");
}

async logout()
{
    await this.page.locator(this.link_logout).click();
}

async addNewEmployee()
{
    await this.page.locator(this.dropdown_PIM).hover();
    await this.page.locator(this.list_EmployeeList).click();
    const frame=this.page.frameLocator(this.frameContainer);
    await frame.locator(this.button_add).click();
    const EmpCode= await frame.locator(this.textbox_code).inputValue();
    console.log("Employee ID is " +EmpCode.trim());
    await frame.locator(this.textbox_firstname).fill(this.firstname);   
    await frame.locator(this.textbox_lastname).fill(this.lastname);
    await frame.locator(this.button_save).click();
    console.log("New Employee added");

}

async editNewEmployee()
{
    await this.page.locator(this.dropdown_PIM).hover();
    await this.page.locator(this.list_EmployeeList).click();
    const frame=this.page.frameLocator(this.frameContainer);
    await frame.locator(this.button_add).click();
    const EmpCode= await frame.locator(this.textbox_code).inputValue();
    console.log("Employee ID is " +EmpCode.trim());
    await frame.locator(this.textbox_firstname).fill(this.firstname);   
    await frame.locator(this.textbox_lastname).fill(this.lastname);
    await frame.locator(this.button_save).click();
    await this.page.locator(this.dropdown_PIM).hover();
    await this.page.locator(this.list_EmployeeList).click();
    await frame.locator(this.select_emp_id).selectOption(this.empIdOption);    
    await frame.locator(this.textbox_searchfor).fill(EmpCode);
    await this.page.waitForLoadState();
    await frame.locator(this.button_search).click();
    await this.page.waitForLoadState();
     //Wait for search results
    const empLink = frame.locator("tr.odd a").first();
    await empLink.waitFor({ state: 'visible' });
    await this.page.waitForLoadState();
    await this.page.waitForTimeout(5000);
    await empLink.click();
   // await frame.locator(this.link_empname).click();
    await this.page.waitForLoadState();

    // 2. FIX: Use 'frame' instead of 'this.page' for the following actions
    await frame.locator(this.button_edit).click();    
    await frame.locator(this.textbox_nickname).fill(this.nickname);
    await frame.locator(this.button_saveedit).click();
    
    // await this.page.locator(this.textbox_nickname).fill(this.nickname);
    // await this.page.locator(this.button_saveedit).click();
    //await expect(this.page.locator(this.textbox_empnickname)).toHaveValue(this.nickname);
    await expect(frame.locator(this.textbox_empnickname)).toHaveValue(this.nickname);
    console.log("Employee nickname updated successfully");
}

async deleteNewEmployee()
{
    await this.page.locator(this.dropdown_PIM).hover();
    await this.page.locator(this.list_EmployeeList).click();
    const frame=this.page.frameLocator(this.frameContainer);
    await frame.locator(this.button_add).click();
    const EmpCode= await frame.locator(this.textbox_code).inputValue();
    console.log("Employee ID is " +EmpCode.trim());
    await frame.locator(this.textbox_firstname).fill(this.firstname);   
    await frame.locator(this.textbox_lastname).fill(this.lastname);
    await frame.locator(this.button_save).click();
    await this.page.locator(this.dropdown_PIM).hover();
    await this.page.locator(this.list_EmployeeList).click();
    await frame.locator(this.select_emp_id).selectOption(this.empIdOption);    
    await frame.locator(this.textbox_searchfor).fill(EmpCode);
    await this.page.waitForLoadState();
    await frame.locator(this.button_search).click();
    await this.page.waitForLoadState();
     //Wait for search results
    const empLink = frame.locator("tr.odd a").first();
    await empLink.waitFor({ state: 'visible' });
    await this.page.waitForLoadState();
    await this.page.waitForTimeout(5000);
    await frame.locator(this.chkbox).click();
    await this.page.waitForTimeout(5000);
    await frame.locator(this.button_delete).click();
    await this.page.waitForTimeout(5000);
    const delete_msg=await frame.locator(this.text_delete_msg).innerText();
    console.log("Delete msg is ","-----" +delete_msg.trim()+"------");
    await expect(frame.locator(this.text_delete_msg)).toHaveText(delete_msg);
    console.log("New Employee deleted successfully");
}

};