import {test,expect} from "@playwright/test"
import { text } from "node:stream/consumers"

test("signup",async ({page}) =>{
await page.goto("https://www.demoblaze.com/index.html")
await page.locator ("#signin2").click()
await page.pause()
await page.locator("#signInModal .btn.btn-secondary").click();
await page.pause()
await page.locator ("#signin2").click()
await page.pause()
await page.locator('//input[@id="sign-username"]').fill("usserrnameeee@12345")
await page.pause()
await page.locator('//input[@id="sign-password"]').fill("Ppaasss@123899")
await page.locator("text=Sign up").nth(1).click()
page.on('dialog',async dialog=>{
//await page.waitForTimeout(4000)
console.log("Dialog message:", dialog.message());
await dialog.accept()  //await dialog.dismiss()
})
await page.pause()
//await page.locator("#signInModal.btn.btn-secondary").click();
//await page.pause()
})