//To provide all re-usuable functions/methods related to Whole Application
import { global } from './global';
export class general extends global {
    async openApplication() {
        await this.page.goto(this.url);
        console.log("Application is opened successfully");
    }
    async login() {
        await this.page.locator(this.textbox_login_name).fill(this.username);
        await this.page.locator(this.textbox_password).fill(this.password);
        await this.page.locator(this.button_login).click();
        console.log("Login is done successfully");
    }
    async logout() {
        await this.page.locator(this.link_logout).click();
        console.log("Logout is done successfully");
    }
    async addnewemployee() {
        await this.page.frameLocator(this.frame_empinfo).locator(this.button_addemp).click();
        await this.page.frameLocator(this.frame_empinfo).locator(this.textbox_empfirstname).fill(this.empfirstname);
        await this.page.frameLocator(this.frame_empinfo).locator(this.textbox_emplastname).fill(this.emplastname);
        await this.page.frameLocator(this.frame_empinfo).locator(this.upload_photo).setInputFiles(this.empphoto_path);
        await this.page.frameLocator(this.frame_empinfo).locator(this.button_saveemp).click();
        console.log("New Employee is added successfully");
    }
    async waitstmnt() {
        await this.page.waitForTimeout(3000)
    }
    async editemployee() {
        await this.page.frameLocator(this.frame_empinfo).locator(this.button_editemp).click();
        await this.page.frameLocator(this.frame_empinfo).locator(this.textbox_nickname).fill(this.empnickname);
        await this.page.frameLocator(this.frame_empinfo).locator(this.button_save).click();
        console.log("Employee is edited successfully");
        await this.page.frameLocator(this.frame_empinfo).locator(this.upload_photo).setInputFiles(this.empphoto_path);
        console.log("Employee photo is uploaded successfully");
       
    }
    async searchemployee() {
        await this.page.locator(this.link_emplyeelist).click();
        await this.page.frameLocator(this.frame_empinfo).locator(this.searchbyempoption).selectOption(this.empsearchoption);
        await this.page.frameLocator(this.frame_empinfo).locator(this.searchbox).fill(this.empsearchname);
        await this.page.frameLocator(this.frame_empinfo).locator(this.searchbutton).click();
        await this.page.frameLocator(this.frame_empinfo).locator(this.selectsearchresult).check();
        console.log("Employee is searched successfully");
    }
    async deleteemployee() {
        //await this.page.locator(this.link_emplyeelist).click();
        //await this.page.frameLocator(this.frame_empinfo).locator(this.last_navigation).click();
        //await this.page.frameLocator(this.frame_empinfo).locator(this.name_selection).check();
        await this.page.frameLocator(this.frame_empinfo).locator(this.button_delete).click();
        console.log("Employee is deleted successfully");
    }
    async uploademployee_photo() {
        await this.page.frameLocator(this.frame_empinfo).locator(this.upload_photo).setInputFiles(this.empphoto_path);
        console.log("Employee photo is uploaded successfully");
    }
}