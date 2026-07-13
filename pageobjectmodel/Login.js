export class Login
{
    constructor(page)
    {
    this.page=page
    this.loginButton=page.locator("#login2")
    this.userrname=page.locator('//input[@id="loginusername"]')
    this.password=page.locator('//input[@id="loginpassword"]')
    //this.submit=page.locator("text=Log in")
    this.modalLoginButton = page.locator("#logInModal .btn-primary");
    }

    async navigatepage()
{
await this.page.goto("https://www.demoblaze.com/index.html")
}
async validateuser()
{
    await this.loginButton .click()
    await this.userrname.fill("username@1234")
    await this.password.fill("Pass@123")
    await this.modalLoginButton.click();
}
async loginsucess()
{
    this.page.on('dialog', async dialog => {
        //await page.waitForTimeout(4000)
        console.log("Dialog message:", dialog.message());
        //await page.locator("text=Log in").nth(1).click()
        await dialog.accept()  //await dialog.dismiss()
    })
    await this.page.waitForNavigation();
}
}

 
