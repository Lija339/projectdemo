export class productlistingpage
{
    constructor(page)
    {
        this.page=page
        this.phonesCategory = page.locator("text=Phones");
        this.proditem = page.locator(".hrefch");
        this.pdt = page.locator(".col-lg-4.col-md-6.mb-4");
       this.success= page.locator(".btn.btn-success.btn-lg")
    }
    async listProducts() {
await this.phonesCategory.click();
await this.proditem.first().waitFor();
const pdtlistt = await this.proditem.allTextContents();
        console.log("Product List:", pdtlistt);
        const pdtcount = await this.pdt.count();
        console.log("Product Count:", pdtcount);
        const pdtname = "Iphone 6 32gb"
    for (let i = 0; i < pdtcount; i++) {
        if (await this.pdt.nth(i).locator('.hrefch').textContent() == pdtname) {
            console.log("Found:", await this.pdt.nth(i).locator('.hrefch').textContent())
            await this.pdt.nth(i).locator(".hrefch").click()
            break;
            
        }
    }
    }

        async selectproduct()
        {
    await this.success.click()
    await this.page.pause()  
        }
        
       

    }

