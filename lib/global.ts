//To provide Test data and Objects related to Whole Application
import {Page } from '@playwright/test';
export class global {
    constructor(public page: Page) { }

    //************************Test Data ********************* */
    public url            : string = "https://sureshitacademy.in/hrms/login.php";
    public username       : string = "sureshit";
    public password       : string = "sureshit";
    public empfirstname   : string = "raghavan";
    public emplastname    : string = "eyunni";
    public empnickname    : string = "raghav";
    public empphoto_path  : string = "C:\\Consultancy\\download.jpg";
    public empsearchname  : string = "eyunni";
    public empsearchoption: string = "Emp. Last Name";
    //************************Test Objects ******************** */
    public textbox_login_name  : string = "//input[@name='txtUserName']";
    public textbox_password    : string = "//input[@name='txtPassword']";
    public textbox_nickname    : string = "//input[@name='txtEmpNickName']";
    public button_login        : string = "//input[@name='Submit']";
    public link_logout         : string = "//a[text()='Logout']";
    public frame_empinfo       : string = "//iframe[@id='rightMenu']";
    public button_addemp       : string = "//input[@value='Add']";
    public textbox_empfirstname: string = "//input[@name='txtEmpFirstName']";
    public textbox_emplastname : string = "//input[@name='txtEmpLastName']";
    public button_saveemp      : string = "//input[@value='Save']";
    public button_editemp      : string = "//input[@id='btnEditPers']";
    public button_save         : string = "//input[@id='btnEditPers']";
    public link_emplyeelist    : string = "//span[text()='PIM']";
    public searchbyempoption   : string = "//select[@name='loc_code']";
    public searchbox           : string = "//input[@name='loc_name']";  
    public searchbutton        : string = "//input[@value='Search']";
    public selectsearchresult  : string = "//tr[contains(.,'raghavan')]//input[@type='checkbox']";
    //public last_navigation     : string = "//a[text()='Last']";
    //public name_selection      : string = "//tr[.//*[normalize-space()='eyunni raghavan']]//input[@type='checkbox']";
    public button_delete       : string = "//input[@value='Delete']";
    public upload_photo        : string = "//input[@name='photofile']"
    
    


}