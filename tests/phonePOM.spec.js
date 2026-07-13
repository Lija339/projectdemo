import { test, expect } from "@playwright/test"
import { pagemanager } from "../pageobjectmodel/pagemanager";
// import {Login} from "../pageobjectmodel/Login"
// import {productlistingpage} from "../pageobjectmodel/productlistingpage";
// import { cartpage } from "../pageobjectmodel/cartpage";
// import { checkoutpage } from "../pageobjectmodel/checkoutpage";
// import { purchaseorder } from "../pageobjectmodel/purhaseorder";
test("saucedemo", async ({ page }) => {
    const pm =new pagemanager(page)
    //Loginflow
    //const login=new Login(page)
    const login =pm.getloginpage()
    await login.navigatepage()
    await login.validateuser()
    await login.loginsucess()
    //productslistingpage
    //const productPage = new productlistingpage(page);
    const productPage=pm.getproductpage()
    await productPage.listProducts();
    await productPage.selectproduct();
    //cartpage
    //const cartpagenavigation = new cartpage(page)
     const cartpagenavigation= pm.getcartpage()
    await cartpagenavigation.carticon()
    await cartpagenavigation.placebutton()
    //checkoutpage
    //const checkouttpage=new checkoutpage(page)
    const checkouttpage=pm.getcheckoutpage()
    await checkouttpage.formfield()
    await checkouttpage.placeorderr()
   //purchaseorder
   //const purchaseepage= new purchaseorder(page)
   const purchaseepage=pm.getpurchasepage()
   await purchaseepage.placeorderpage()
   await purchaseepage.logoutt()
    })
  
    
    


    //purchase order
//     const msg = await page.locator(".sweet-alert.showSweetAlert.visible").textContent()
//     console.log("Successful Message:", msg)
//     const msg1 = await page.locator(".lead.text-muted ").textContent()
//     console.log("Purchase Summary:", msg1)
//     await page.pause()
//     await page.locator(".sa-button-container").click()
//     await page.pause()
//     await page.locator("#logout2").click()
//     await page.pause()
// })


