export class checkoutpage
{
    constructor(page)
    {
this.page=page
this.name =page.locator('//input[@id="name"]')
this.country=page.locator('//input[@id="country"]')
this.city=page.locator('//input[@id="city"]')
this.cart=page.locator('//input[@id="card"]')
this.month=page.locator('//input[@id="month"]')
this.year=page.locator('//input[@id="year"]')
this.purchaseorder=page.locator('button[onclick="purchaseOrder()"]')
    }
    async formfield()
    {
    await this.name.fill("AAA")
    await this.page.pause()
    await this.country.fill("India")
    await this.page.pause()
    await this.city.fill("RRR")
    await this.page.pause()
    await this.cart.fill("4444444448")
    await this.page.pause()
    await this.month.fill("April")
    await this.page.pause()
    await this.year.fill("2039")
    await this.page.pause()
    }
    async placeorderr()
    {
    await this.purchaseorder.click()
    await this.page.pause()
    }
}


