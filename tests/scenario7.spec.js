import {test,expect} from "@playwright/test"

test("saucedemo",async({page})=>{
await page.goto("https://www.demoblaze.com/index.html")
await page.locator ("#login2").click()
await page.pause()
await page.locator('//input[@id="loginusername"]').fill("username@1234")
await page.pause()
await page.locator('//input[@id="loginpassword"]').fill("Pass@123")
//await page.locator("text=Log in").nth(1).click()
page.on('dialog',async dialog=>{
//await page.waitForTimeout(4000)
console.log("Dialog message:", dialog.message());
await dialog.accept()  //await dialog.dismiss()
})
await page.locator("text=Log in").nth(1).click()
const prodtitem =page.locator(".hrefch")
await prodtitem.first().waitFor()
const pdtlistt = await prodtitem.allTextContents()
console.log("Product List:", pdtlistt)
const pdt= page.locator(".col-lg-4.col-md-6.mb-4")
const pdtcount=await pdt.count()
console.log("Product Count:", pdtcount)
const pdtname = "Samsung galaxy s6" 
for(let i=0; i<pdtcount; i++)
{
if(await pdt.nth(i).locator('.hrefch').textContent()==pdtname)
{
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
})


