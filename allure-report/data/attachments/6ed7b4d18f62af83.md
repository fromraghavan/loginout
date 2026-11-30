# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TC003.spec.ts >> TC003: Verify edit employee functionality
- Location: tests\TC003.spec.ts:4:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.check: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//iframe[@id=\'rightMenu\']').contentFrame().locator('//tr[.//*[normalize-space()=\'eyunni raghavan\']]//input[@type=\'checkbox\']')

```

# Page snapshot

```yaml
- generic [ref=f6e1]:
  - list [ref=f6e5]:
    - listitem [ref=f6e6]: Welcome sureshit
    - listitem [ref=f6e7]:
      - link "Change Password" [ref=f6e8] [cursor=pointer]:
        - /url: ./lib/controllers/CentralController.php?mtcode=CPW&capturemode=updatemode&id=USR012
    - listitem [ref=f6e9]:
      - link "Logout" [ref=f6e10] [cursor=pointer]:
        - /url: ./index.php?ACT=logout
  - generic [ref=f6e11]:
    - list:
      - listitem [ref=f6e12] [cursor=pointer]:
        - link "Admin" [ref=f6e13]:
          - /url: ./index.php?menu_no_top=eim
        - list [ref=f6e15]:
          - listitem [ref=f6e16]:
            - link "Company Info" [ref=f6e17]:
              - /url: "#"
            - list [ref=f6e19]:
              - listitem [ref=f6e20]:
                - link "General" [ref=f6e21]:
                  - /url: index.php?uniqcode=GEN&menu_no_top=eim
              - listitem [ref=f6e23]:
                - link "Locations" [ref=f6e24]:
                  - /url: index.php?uniqcode=LOC&menu_no_top=eim
              - listitem [ref=f6e26]:
                - link "Company Structure" [ref=f6e27]:
                  - /url: index.php?uniqcode=CST&menu_no_top=eim
              - listitem [ref=f6e29]:
                - link "Company Property" [ref=f6e30]:
                  - /url: index.php?uniqcode=TCP&menu_no_top=eim&pageNo=1
          - listitem [ref=f6e32]:
            - link "Job" [ref=f6e33]:
              - /url: "#"
            - list [ref=f6e35]:
              - listitem [ref=f6e36]:
                - link "Job Titles" [ref=f6e37]:
                  - /url: index.php?uniqcode=JOB&menu_no_top=eim
              - listitem [ref=f6e39]:
                - link "Job Specifications" [ref=f6e40]:
                  - /url: index.php?uniqcode=SPC&menu_no_top=eim
              - listitem [ref=f6e42]:
                - link "Pay Grades" [ref=f6e43]:
                  - /url: index.php?uniqcode=SGR&menu_no_top=eim
              - listitem [ref=f6e45]:
                - link "Employment Status" [ref=f6e46]:
                  - /url: index.php?uniqcode=EST&menu_no_top=eim
              - listitem [ref=f6e48]:
                - link "EEO Job Categories" [ref=f6e49]:
                  - /url: index.php?uniqcode=EEC&menu_no_top=eim
          - listitem [ref=f6e51]:
            - link "Qualification" [ref=f6e52]:
              - /url: "#"
            - list [ref=f6e54]:
              - listitem [ref=f6e55]:
                - link "Education" [ref=f6e56]:
                  - /url: index.php?uniqcode=EDU&menu_no_top=eim
              - listitem [ref=f6e58]:
                - link "Licenses" [ref=f6e59]:
                  - /url: index.php?uniqcode=LIC&menu_no_top=eim
          - listitem [ref=f6e61]:
            - link "Skills" [ref=f6e62]:
              - /url: "#"
            - list [ref=f6e64]:
              - listitem [ref=f6e65]:
                - link "Skills" [ref=f6e66]:
                  - /url: index.php?uniqcode=SKI&menu_no_top=eim
              - listitem [ref=f6e68]:
                - link "Languages" [ref=f6e69]:
                  - /url: index.php?uniqcode=LAN&menu_no_top=eim
          - listitem [ref=f6e71]:
            - link "Memberships" [ref=f6e72]:
              - /url: "#"
            - list [ref=f6e74]:
              - listitem [ref=f6e75]:
                - link "Membership Types" [ref=f6e76]:
                  - /url: index.php?uniqcode=MEM&menu_no_top=eim
              - listitem [ref=f6e78]:
                - link "Memberships" [ref=f6e79]:
                  - /url: index.php?uniqcode=MME&menu_no_top=eim
          - listitem [ref=f6e81]:
            - link "Nationality & Race" [ref=f6e82]:
              - /url: "#"
            - list [ref=f6e84]:
              - listitem [ref=f6e85]:
                - link "Nationality" [ref=f6e86]:
                  - /url: index.php?uniqcode=NAT&menu_no_top=eim
              - listitem [ref=f6e88]:
                - link "Ethnic Races" [ref=f6e89]:
                  - /url: index.php?uniqcode=ETH&menu_no_top=eim
          - listitem [ref=f6e91]:
            - link "Users" [ref=f6e92]:
              - /url: "#"
            - list [ref=f6e94]:
              - listitem [ref=f6e95]:
                - link "HR Admin Users" [ref=f6e96]:
                  - /url: index.php?uniqcode=USR&menu_no_top=eim&isAdmin=Yes
              - listitem [ref=f6e98]:
                - link "ESS Users" [ref=f6e99]:
                  - /url: index.php?uniqcode=USR&menu_no_top=eim&isAdmin=No
              - listitem [ref=f6e101]:
                - link "Admin User Groups" [ref=f6e102]:
                  - /url: index.php?uniqcode=USG&menu_no_top=eim
          - listitem [ref=f6e104]:
            - link "Email Notifications" [ref=f6e105]:
              - /url: "#"
            - list [ref=f6e107]:
              - listitem [ref=f6e108]:
                - link "Configuration" [ref=f6e109]:
                  - /url: index.php?uniqcode=EMX&menu_no_top=eim
              - listitem [ref=f6e111]:
                - link "Subscribe" [ref=f6e112]:
                  - /url: index.php?uniqcode=ENS&menu_no_top=eim
          - listitem [ref=f6e114]:
            - link "Project Info" [ref=f6e115]:
              - /url: "#"
            - list [ref=f6e117]:
              - listitem [ref=f6e118]:
                - link "Customers" [ref=f6e119]:
                  - /url: index.php?uniqcode=CUS&menu_no_top=eim
              - listitem [ref=f6e121]:
                - link "Projects" [ref=f6e122]:
                  - /url: index.php?uniqcode=PRJ&menu_no_top=eim
              - listitem [ref=f6e124]:
                - link "Project Activities" [ref=f6e125]:
                  - /url: index.php?uniqcode=PAC&menu_no_top=eim
          - listitem [ref=f6e127]:
            - link "Data Import/Export" [ref=f6e128]:
              - /url: "#"
            - list [ref=f6e130]:
              - listitem [ref=f6e131]:
                - link "Define Custom Export" [ref=f6e132]:
                  - /url: index.php?uniqcode=CEX&menu_no_top=eim
              - listitem [ref=f6e134]:
                - link "Export" [ref=f6e135]:
                  - /url: index.php?uniqcode=CSE&menu_no_top=eim
              - listitem [ref=f6e137]:
                - link "Define Custom Import" [ref=f6e138]:
                  - /url: index.php?uniqcode=CIM&menu_no_top=eim
              - listitem [ref=f6e140]:
                - link "Import" [ref=f6e141]:
                  - /url: index.php?uniqcode=IMP&menu_no_top=eim
          - listitem [ref=f6e143]:
            - link "Custom Fields" [ref=f6e144]:
              - /url: index.php?uniqcode=CTM&menu_no_top=eim
      - listitem [ref=f6e146] [cursor=pointer]:
        - link "PIM" [ref=f6e147]:
          - /url: ./index.php?menu_no_top=hr
        - list [ref=f6e149]:
          - listitem [ref=f6e150]:
            - link "Employee List" [ref=f6e151]:
              - /url: ./lib/controllers/CentralController.php?reqcode=EMP&VIEW=MAIN&sortField=0&sortOrder0=ASC
          - listitem [ref=f6e153]:
            - link "Add Employee" [ref=f6e154]:
              - /url: ./lib/controllers/CentralController.php?reqcode=EMP&capturemode=addmode
      - listitem [ref=f6e156] [cursor=pointer]:
        - link "Leave" [ref=f6e157]:
          - /url: ./index.php?menu_no_top=leave
        - list [ref=f6e159]:
          - listitem [ref=f6e160]:
            - link "Leave Summary" [ref=f6e161]:
              - /url: "#"
            - list [ref=f6e163]:
              - listitem [ref=f6e164]:
                - link "Employee Leave Summary" [ref=f6e165]:
                  - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Leave_Select_Employee_Leave_Summary
          - listitem [ref=f6e167]:
            - link "Define Days Off" [ref=f6e168]:
              - /url: "#"
            - list [ref=f6e170]:
              - listitem [ref=f6e171]:
                - link "Days Off" [ref=f6e172]:
                  - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Holiday_Weekend_List
              - listitem [ref=f6e174]:
                - link "Specific Holidays" [ref=f6e175]:
                  - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Holiday_Specific_List
          - listitem [ref=f6e177]:
            - link "Define Leave Types" [ref=f6e178]:
              - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Leave_Type_Summary
          - listitem [ref=f6e180]:
            - link "Assign Leave" [ref=f6e181]:
              - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Leave_Apply_Admin_view
          - listitem [ref=f6e183]:
            - link "Leave List" [ref=f6e184]:
              - /url: lib/controllers/CentralController.php?leavecode=Leave&action=Leave_FetchLeaveAdmin&NewQuery=1
      - listitem [ref=f6e186] [cursor=pointer]:
        - link "Time" [ref=f6e187]:
          - /url: ./index.php?menu_no_top=time
        - list [ref=f6e189]:
          - listitem [ref=f6e190]:
            - link "Timesheets" [ref=f6e191]:
              - /url: lib/controllers/CentralController.php?timecode=Time&action=View_Select_Employee
            - list [ref=f6e193]:
              - listitem [ref=f6e194]:
                - link "Print Timesheets" [ref=f6e195]:
                  - /url: lib/controllers/CentralController.php?timecode=Time&action=Select_Timesheets_View
              - listitem [ref=f6e197]:
                - link "Employee timesheets" [ref=f6e198]:
                  - /url: lib/controllers/CentralController.php?timecode=Time&action=View_Select_Employee
          - listitem [ref=f6e200]:
            - link "Attendance" [ref=f6e201]:
              - /url: lib/controllers/CentralController.php?timecode=Time&action=Show_Employee_Report
            - list [ref=f6e203]:
              - listitem [ref=f6e204]:
                - link "Employee Reports" [ref=f6e205]:
                  - /url: lib/controllers/CentralController.php?timecode=Time&action=Show_Employee_Report
              - listitem [ref=f6e207]:
                - link "Configuration" [ref=f6e208]:
                  - /url: lib/controllers/CentralController.php?timecode=Time&action=Show_Attendance_Config
          - listitem [ref=f6e210]:
            - link "Employee Reports" [ref=f6e211]:
              - /url: lib/controllers/CentralController.php?timecode=Time&action=Employee_Report_Define
          - listitem [ref=f6e213]:
            - link "Project Reports" [ref=f6e214]:
              - /url: lib/controllers/CentralController.php?timecode=Time&action=Project_Report_Define
          - listitem [ref=f6e216]:
            - link "Work shifts" [ref=f6e217]:
              - /url: lib/controllers/CentralController.php?timecode=Time&action=View_Work_Shifts
      - listitem [ref=f6e219] [cursor=pointer]:
        - link "Benefits" [ref=f6e220]:
          - /url: ./index.php?menu_no_top=benefits
        - list [ref=f6e222]:
          - listitem [ref=f6e223]:
            - link "Health savings plan" [ref=f6e224]:
              - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Hsp_Summary&year=2026
            - list [ref=f6e226]:
              - listitem [ref=f6e227]:
                - link "Define HSP" [ref=f6e228]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Define_Health_Savings_Plans
              - listitem [ref=f6e230]:
                - link "Employee HSP Summary" [ref=f6e231]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Hsp_Summary&year=2026
              - listitem [ref=f6e233]:
                - link "HSP Payments Due" [ref=f6e234]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=List_Hsp_Due
              - listitem [ref=f6e236]:
                - link "HSP Expenditures" [ref=f6e237]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Hsp_Expenditures_Select_Year_And_Employee
              - listitem [ref=f6e239]:
                - link "HSP Used" [ref=f6e240]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Hsp_Used_Select_Year&year=2026
          - listitem [ref=f6e242]:
            - link "Payroll schedule" [ref=f6e243]:
              - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Benefits_Schedule_Select_Year
            - list [ref=f6e245]:
              - listitem [ref=f6e246]:
                - link "View Payroll Schedule" [ref=f6e247]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=Benefits_Schedule_Select_Year
              - listitem [ref=f6e249]:
                - link "Add Pay Period" [ref=f6e250]:
                  - /url: lib/controllers/CentralController.php?benefitcode=Benefits&action=View_Add_Pay_Period
      - listitem [ref=f6e252] [cursor=pointer]:
        - link "Recruitment" [ref=f6e253]:
          - /url: ./index.php?menu_no_top=recruit
        - list [ref=f6e255]:
          - listitem [ref=f6e256]:
            - link "Job Vacancies" [ref=f6e257]:
              - /url: lib/controllers/CentralController.php?recruitcode=Vacancy&action=List
          - listitem [ref=f6e259]:
            - link "Applicants" [ref=f6e260]:
              - /url: lib/controllers/CentralController.php?recruitcode=Application&action=List
      - listitem [ref=f6e262] [cursor=pointer]:
        - link "Performance" [ref=f6e263]:
          - /url: index.php?uniqcode=KPI&menu_no_top=eim&uri=./symfony/web/index.php/performance/viewReview/mode/new
        - list [ref=f6e265]:
          - listitem [ref=f6e266]:
            - link "KPI List" [ref=f6e267]:
              - /url: index.php?uniqcode=KPI&menu_no_top=performance&uri=./symfony/web/index.php/performance/listDefineKpi
          - listitem [ref=f6e269]:
            - link "Add KPI" [ref=f6e270]:
              - /url: index.php?uniqcode=KPI&menu_no_top=performance&uri=./symfony/web/index.php/performance/saveKpi
          - listitem [ref=f6e272]:
            - link "Copy KPI" [ref=f6e273]:
              - /url: index.php?uniqcode=KPI&menu_no_top=performance&uri=./symfony/web/index.php/performance/copyKpi
          - listitem [ref=f6e275]:
            - link "Add Review" [ref=f6e276]:
              - /url: index.php?uniqcode=KPI&menu_no_top=performance&uri=./symfony/web/index.php/performance/saveReview
          - listitem [ref=f6e278]:
            - link "Reviews" [ref=f6e279]:
              - /url: index.php?uniqcode=KPI&menu_no_top=performance&uri=./symfony/web/index.php/performance/viewReview/mode/new
      - listitem [ref=f6e281] [cursor=pointer]:
        - link "Reports" [ref=f6e282]:
          - /url: ./index.php?menu_no_top=rep
        - list [ref=f6e284]:
          - listitem [ref=f6e285]:
            - link "View Reports" [ref=f6e286]:
              - /url: index.php?repcode=EMPVIEW&menu_no_top=rep
          - listitem [ref=f6e288]:
            - link "Define Reports" [ref=f6e289]:
              - /url: index.php?repcode=EMPDEF&menu_no_top=rep
      - listitem [ref=f6e291] [cursor=pointer]:
        - link "Bug Tracker" [ref=f6e292]:
          - /url: ./index.php?menu_no_top=bug
      - listitem [ref=f6e294] [cursor=pointer]:
        - link "Help" [ref=f6e295]:
          - /url: "#"
        - list [ref=f6e297]:
          - listitem [ref=f6e298]:
            - link "Help Contents" [ref=f6e299]:
              - /url: help.php
          - listitem [ref=f6e301]:
            - link "Support" [ref=f6e302]:
              - /url: http://www.orangehrm.com/subscribe-support.shtml
          - listitem [ref=f6e304]:
            - link "Forum" [ref=f6e305]:
              - /url: http://www.orangehrm.com/forum/
          - listitem [ref=f6e307]:
            - link "Blog" [ref=f6e308]:
              - /url: http://www.orangehrm.com/blog/
  - iframe [active] [ref=f6e311]:
    - generic [ref=f7e8]:
      - heading "Employee Information" [level=2] [ref=f7e10]
      - generic [ref=f7e11]:
        - generic [ref=f7e12]: "Search By:"
        - combobox "Search By:" [ref=f7e13]:
          - option "-Select-" [selected]
          - option "Emp. ID"
          - option "Emp. First Name"
          - option "Emp. Last Name"
          - option "Emp. Middle Name"
          - option "Job Title"
          - option "Employment status"
          - option "Sub-Division"
          - option "Supervisor"
        - generic [ref=f7e14]: "Search For:"
        - textbox "Search For:" [ref=f7e15]
        - button "Search" [ref=f7e16]
        - button "Reset" [ref=f7e17]
      - generic [ref=f7e18]:
        - generic [ref=f7e19]:
          - button "Add" [ref=f7e20]
          - button "Delete" [ref=f7e21]
        - generic [ref=f7e22]:
          - link "First" [ref=f7e23] [cursor=pointer]:
            - /url: javascript:chgPage(1);
          - link "Previous" [ref=f7e24] [cursor=pointer]:
            - /url: javascript:prevPage();
          - link "164" [ref=f7e25] [cursor=pointer]:
            - /url: javascript:chgPage(164);
          - link "165" [ref=f7e26] [cursor=pointer]:
            - /url: javascript:chgPage(165);
          - link "166" [ref=f7e27] [cursor=pointer]:
            - /url: javascript:chgPage(166);
          - link "167" [ref=f7e28] [cursor=pointer]:
            - /url: javascript:chgPage(167);
          - link "168" [ref=f7e29] [cursor=pointer]:
            - /url: javascript:chgPage(168);
          - text: 169 Next Last
      - table [ref=f7e30]:
        - rowgroup [ref=f7e31]:
          - row [ref=f7e32]:
            - cell [ref=f7e33]:
              - checkbox [ref=f7e34]
            - cell [ref=f7e35]:
              - link "Employee Id" [ref=f7e36] [cursor=pointer]:
                - /url: "#"
            - cell [ref=f7e37]:
              - link "Employee Name" [ref=f7e38] [cursor=pointer]:
                - /url: "#"
            - cell [ref=f7e39]:
              - link "Job Title" [ref=f7e40] [cursor=pointer]:
                - /url: "#"
            - cell [ref=f7e41]:
              - link "Employment status" [ref=f7e42] [cursor=pointer]:
                - /url: "#"
            - cell [ref=f7e43]:
              - link "Sub-Division" [ref=f7e44] [cursor=pointer]:
                - /url: "#"
            - cell [ref=f7e45]:
              - link "Supervisor" [ref=f7e46] [cursor=pointer]:
                - /url: "#"
        - rowgroup [ref=f7e47]:
          - row [ref=f7e48]:
            - cell [ref=f7e49]:
              - checkbox [ref=f7e50]
            - cell "EMP1789815658037" [ref=f7e51]
            - cell [ref=f7e52]:
              - link "Mani Bharat Mahaj" [ref=f7e53] [cursor=pointer]:
                - /url: ./CentralController.php?menu_no_top=hr&id=14070&capturemode=updatemode&reqcode=EMP&currentPage=169
            - cell "-" [ref=f7e54]
            - cell "-" [ref=f7e55]
            - cell "-" [ref=f7e56]
            - cell "-" [ref=f7e57]
          - row [ref=f7e58]:
            - cell [ref=f7e59]:
              - checkbox [ref=f7e60]
            - cell "EMP1789815786021" [ref=f7e61]
            - cell [ref=f7e62]:
              - link "Mani Bharat Mahaj" [ref=f7e63] [cursor=pointer]:
                - /url: ./CentralController.php?menu_no_top=hr&id=14071&capturemode=updatemode&reqcode=EMP&currentPage=169
            - cell "-" [ref=f7e64]
            - cell "-" [ref=f7e65]
            - cell "-" [ref=f7e66]
            - cell "-" [ref=f7e67]
          - row [ref=f7e68]:
            - cell [ref=f7e69]:
              - checkbox [ref=f7e70]
            - cell "EMP1790000574998" [ref=f7e71]
            - cell [ref=f7e72]:
              - link "Mani Bharat Mahaj" [ref=f7e73] [cursor=pointer]:
                - /url: ./CentralController.php?menu_no_top=hr&id=14397&capturemode=updatemode&reqcode=EMP&currentPage=169
            - cell "-" [ref=f7e74]
            - cell "-" [ref=f7e75]
            - cell "-" [ref=f7e76]
            - cell "-" [ref=f7e77]
          - row [ref=f7e78]:
            - cell [ref=f7e79]:
              - checkbox [ref=f7e80]
            - cell "EMP1791961634673" [ref=f7e81]
            - cell [ref=f7e82]:
              - link "Mani Bharat Mahaj" [ref=f7e83] [cursor=pointer]:
                - /url: ./CentralController.php?menu_no_top=hr&id=17724&capturemode=updatemode&reqcode=EMP&currentPage=169
            - cell "-" [ref=f7e84]
            - cell "-" [ref=f7e85]
            - cell "-" [ref=f7e86]
            - cell "-" [ref=f7e87]
          - row [ref=f7e88]:
            - cell [ref=f7e89]:
              - checkbox [ref=f7e90]
            - cell "NY7664" [ref=f7e91]
            - cell [ref=f7e92]:
              - link "AYUSHMA SINGH" [ref=f7e93] [cursor=pointer]:
                - /url: ./CentralController.php?menu_no_top=hr&id=16517&capturemode=updatemode&reqcode=EMP&currentPage=169
            - cell "-" [ref=f7e94]
            - cell "-" [ref=f7e95]
            - cell "-" [ref=f7e96]
            - cell "-" [ref=f7e97]
  - link "SureshIT" [ref=f6e313] [cursor=pointer]:
    - /url: "#"
```

# Test source

```ts
  1  | //To provide all re-usuable functions/methods related to Whole Application
  2  | import { global } from './global';
  3  | export class general extends global {
  4  |     async openApplication() {
  5  |         await this.page.goto(this.url);
  6  |         console.log("Application is opened successfully");
  7  |     }
  8  |     async login() {
  9  |         await this.page.locator(this.textbox_login_name).fill(this.username);
  10 |         await this.page.locator(this.textbox_password).fill(this.password);
  11 |         await this.page.locator(this.button_login).click();
  12 |         console.log("Login is done successfully");
  13 |     }
  14 |     async logout() {
  15 |         await this.page.locator(this.link_logout).click();
  16 |         console.log("Logout is done successfully");
  17 |     }
  18 |     async addnewemployee() {
  19 |         await this.page.frameLocator(this.frame_empinfo).locator(this.button_addemp).click();
  20 |         await this.page.frameLocator(this.frame_empinfo).locator(this.textbox_empfirstname).fill(this.empfirstname);
  21 |         await this.page.frameLocator(this.frame_empinfo).locator(this.textbox_emplastname).fill(this.emplastname);
  22 |         await this.page.frameLocator(this.frame_empinfo).locator(this.upload_photo).setInputFiles(this.empphoto_path);
  23 |         await this.page.frameLocator(this.frame_empinfo).locator(this.button_saveemp).click();
  24 |         console.log("New Employee is added successfully");
  25 |     }
  26 |     async waitstmnt() {
  27 |         await this.page.waitForTimeout(3000)
  28 |     }
  29 |     async editemployee() {
  30 |         await this.page.frameLocator(this.frame_empinfo).locator(this.button_editemp).click();
  31 |         await this.page.frameLocator(this.frame_empinfo).locator(this.textbox_nickname).fill(this.empnickname);
  32 |         await this.page.frameLocator(this.frame_empinfo).locator(this.button_save).click();
  33 |         console.log("Employee is edited successfully");
  34 |     }
  35 |     async deleteemployee() {
  36 |         await this.page.locator(this.link_emplyeelist).click();
  37 |         await this.page.frameLocator(this.frame_empinfo).locator(this.last_navigation).click();
> 38 |         await this.page.frameLocator(this.frame_empinfo).locator(this.name_selection).check();
     |                                                                                       ^ Error: locator.check: Test timeout of 30000ms exceeded.
  39 |         await this.page.frameLocator(this.frame_empinfo).locator(this.button_delete).click();
  40 |         console.log("Employee is deleted successfully");
  41 |     }
  42 |     async uploademployee_photo() {
  43 |         await this.page.frameLocator(this.frame_empinfo).locator(this.upload_photo).setInputFiles('C:\\Users\\eyunn\\OneDrive\\Pictures\\26.05.2023_12.11.08_REC.jpg');
  44 |         console.log("Employee photo is uploaded successfully");
  45 |     }
  46 | }
```