import { test, expect } from "@playwright/test"

test("saucedemo", async ({ page }) => {
    await page.goto("https://www.demoblaze.com/index.html")
    await page.locator("#login2").click()
    await page.pause()
    await page.locator('//input[@id="loginusername"]').fill("username@1234")
    await page.pause()
    await page.locator('//input[@id="loginpassword"]').fill("Pass@123")
    //await page.locator("text=Log in").nth(1).click()
    page.on('dialog', async dialog => {
        //await page.waitForTimeout(4000)
        console.log("Dialog message:", dialog.message());
        //await page.locator("text=Log in").nth(1).click()
        await dialog.accept()  //await dialog.dismiss()
    })
    await page.locator("text=Log in").nth(1).click()
    await page.waitForNavigation();
    await page.locator("text=Monitors").click()
    await page.pause()
    const prodtitem = page.locator(".hrefch")
    await prodtitem.first().waitFor()
    const pdtlistt = await prodtitem.allTextContents()
    await page.pause()
    console.log("Product List:", pdtlistt)
    const pdt = page.locator(".col-lg-4.col-md-6.mb-4")
    const pdtcount = await pdt.count()
    console.log("Product Count:", pdtcount)
    const pdtname = "Apple monitor 24"
    for (let i = 0; i < pdtcount; i++) {
        if (await pdt.nth(i).locator('.hrefch').textContent() == pdtname) {
            console.log("Found:", await pdt.nth(i).locator('.hrefch').textContent())
            await pdt.nth(i).locator(".hrefch").click()
            break;
        }
        await page.pause()
    }
    //page.on('dialog',async dialog=>{
    //await page.waitForTimeout(4000)
    //console.log("Dialog message:", dialog.message());
    //await dialog.accept()  //await dialog.dismiss()
    //})
    await page.locator(".btn.btn-success.btn-lg").click()
    await page.pause()
    await page.locator("#cartur").click()
    await page.pause()
    await page.locator(".btn.btn-success").click()
    await page.pause()
    await page.locator('//input[@id="name"]').fill("AAA")
    await page.pause()
    await page.locator('//input[@id="country"]').fill("India")
    await page.pause()
    await page.locator('//input[@id="city"]').fill("RRR")
    await page.pause()
    await page.locator('//input[@id="card"]').fill("4444444448")
    await page.pause()
    await page.locator('//input[@id="month"]').fill("April")
    await page.pause()
    await page.locator('//input[@id="year"]').fill("2039")
    await page.pause()
    await page.locator('button[onclick="purchaseOrder()"]').click()
    await page.pause()
    const msg = await page.locator(".sweet-alert.showSweetAlert.visible").textContent()
    console.log("Successful Message:", msg)
    const msg1 = await page.locator(".lead.text-muted").textContent()
    //const msg1 = await page.locator(".sweet-alert.showSweetAlert.visible").textContent()
    console.log("Purchase Summary:", msg1)
    await page.locator(".sa-button-container").click()
    await page.pause()
    await page.locator("#logout2").click()
    await page.pause()
})


