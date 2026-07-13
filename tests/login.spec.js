import {test,expect} from "@playwright/test"
import { text } from "node:stream/consumers"
import testdata from "../testdata/login.json"
//const dataset = require('../testdata/login.json')

const dataset = JSON.parse(JSON.stringify(testdata))


for(const dataset of testdata)
{

test(`login ${dataset.password}`,async({page}) =>{
await page.goto("https://www.demoblaze.com/index.html")
await page.locator ("#login2").click()
await page.pause()
await page.locator('//input[@id="loginusername"]').fill(dataset.username)
await page.pause()
await page.locator('//input[@id="loginpassword"]').fill(dataset.password)
await page.locator("text=Log in").nth(1).click()
page.on('dialog',async dialog=>{
//await page.waitForTimeout(4000)
console.log("Dialog message:", dialog.message());
await dialog.accept()  //await dialog.dismiss()
})
})
}

