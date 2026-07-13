import { Login } from "./Login";
import { productlistingpage } from "./productlistingpage";
import { cartpage } from "./cartpage";
import { checkoutpage} from "./checkoutpage";  
import { purchaseorder } from "./purhaseorder";

export class pagemanager
{
    constructor(page)
    {
        this.page=page
        this.login=new Login(page)
        this.loginproductPage = new productlistingpage(page);
        this.cartpagenavigation = new cartpage(page)
        this.checkouttpage=new checkoutpage(page)
        this.purchaseepage= new purchaseorder(page)
    }

    getloginpage()
    {
        return this.login;
    }
    getproductpage()
    {
        return this.loginproductPage;
    }
    getcartpage()
    {
        return this.cartpagenavigation;
    }
    getcheckoutpage()
    {
        return this.checkouttpage
    
    }
    getpurchasepage()
    {
        return this.purchaseepage
    }
}