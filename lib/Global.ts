import {Page, FrameLocator, Locator} from '@playwright/test';

export class global{
constructor(public page: Page){
this.page=page;
}
/***********Define Test Data**********/
public url:string = "https://ctcorphyd.com/SureshIT/login.php";
public username : string="sureshit";
public password : string="sureshit";
public lastname : string="HAri";
public firstname : string="Ram";
public nickname : string="Vishnu";
public empIdOption : string="Emp. ID";
public deletemsg : string="Successfully Deleted";

/***********Object / Locators**********/
public textbox_loginname = "//input[@name='txtUserName']";
public textbox_password = "//input[@name='txtPassword']";
public button_login = "//input[@type='Submit']";
public link_logout = "//a[text()='Logout']";
public dropdown_PIM ="//span[text()='PIM']";
public list_EmployeeList="//span[text()='Employee List']";

/*********** Iframe Locators (Using Getters) **********/
public frameContainer="//iframe[@id='rightMenu']"
public button_add="//input[@value='Add']";
public button_delete="//input[@value='Delete']";
public textbox_code="//input[@id='txtEmployeeId']";
public textbox_lastname="//input[@name='txtEmpLastName']";
public textbox_firstname="//input[@name='txtEmpFirstName']"
public button_save="//input[@value='Save']";
public dropdown="//select[@name='loc_code']";
public select_emp_id= "//select[@name='loc_code']";
public textbox_searchfor="//input[@name='loc_name']";
public button_search="//input[@value='Search']";
public chkbox="//tr[@class='odd']/td/input[@class='checkbox']";
public link_empname="//a[@href='./CentralController.php?menu_no_top=hr&id=5091&capturemode=updatemode&reqcode=EMP&currentPage=1']";
public button_edit="//input[@id='btnEditPers']";
public textbox_nickname="//input[@name='txtEmpNickName']";
public textbox_empnickname="//input[@name='txtEmpNickName']";
public button_saveedit="//input[@class='savebutton'][@id='btnEditPers']";
public text_delete_msg="//span[text()='Successfully Deleted']";


}







