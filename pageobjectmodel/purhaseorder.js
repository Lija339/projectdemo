export class purchaseorder
{
    constructor(page)
    {
this.page=page
this.msg =page.locator(".sweet-alert.showSweetAlert.visible")
this.msg1 =page.locator(".lead.text-muted ")
this.okbutton=page.locator(".sa-button-container")
this.logout=page.locator("#logout2")
    }

    async placeorderpage()
{
const msgg=await this.msg.textContent()
console.log("Successful Message:", msgg)
//this.msgg.textContent()
 const msgg2 = await this.msg1.textContent();
console.log("Purchase Summary:", msgg2);
await this.okbutton.click()
await this.page.pause()
}

async logoutt()
{
   await this.logout.click()
   await this.page.pause() 
}
}



