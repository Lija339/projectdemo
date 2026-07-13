export class cartpage
{
    constructor(page)
    {
        this.page=page
        this.cartbutton=page.locator("#cartur")
        this.placeorderbutton=page.locator(".btn.btn-success")
    }

    async carticon()
    {
        await this.cartbutton.click()
    }
    async placebutton()
    {
        await this.placeorderbutton.click()
    }
}

