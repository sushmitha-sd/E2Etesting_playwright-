import test, { expect } from "playwright/test"; 
import { POManager } from '../PageObjects/POManager';
import loginData from '../utils/Testdata.json';


for (let user of loginData) {
test(`Login and navigate dashboard for ${user.testid}`,async({page})=>{

// Create an instance of POManager, passing the page
  const poManager = new POManager(page,user.productName);

  // Now call methods on the instance
  const loginPage = poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(user.username, user.pwd);

  const dashbaordpage = poManager.getDashboardPage();
  await dashbaordpage.dashboard(user.productName);

  const orderedPage = poManager.getOrderedPage();
  await orderedPage.OrderedPage();
  
  const payementpage = poManager.getPaymentPage();
  await payementpage.personalInfo(user.cvvcode, user.name)
  await payementpage.shippingInfo(user.country)

  const orderhistroydetailspage = poManager.getorderhistroydetailspage();
  await orderhistroydetailspage.OrderhistroyPage()
  await orderhistroydetailspage.searchOrderAndSelect()
  await orderhistroydetailspage.viewOrdersummary()

})
  }