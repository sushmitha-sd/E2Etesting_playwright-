import test, { expect } from "playwright/test"; 

test('pvrcinema page',async({page})=>{

// 1. Launch the browser.
// 2. Navigate to https://www.pvrcinemas.com/.
await page.goto("https://www.pvrcinemas.com/")
// 3. Select the required city.
 const citydd = page.getByPlaceholder("Search for city")
await citydd.click()
await citydd.fill("chennai")
// 4. Click on the Cinema option.
await page.locator(".col-lg-6.col-6.plr-cities").filter({hasText : 'chennai'}).click()
// 5. Click on Select Cinema dropdown.
await page.locator(".date-show span").last().click()
// 6. Select any available cinema from the list.
await page.getByLabel("Select Cinema").last().click()
await page.locator(".p-dropdown-item").filter({hasText : 'INOX National,Virugambakkam Chennai'}).click()
// 7. Select any available date (Today/Tomorrow/Upcoming).
await page.getByText("Tomorrow").click()
// 8. Select any available movie from the movie list.
await page.locator(".p-dropdown-item").filter({hasText : 'WITH LOVE'}).click()
// 9. Select any available show time.
await page.getByText("12:15 PM").click()
// 10. Click on the Submit button.
await page.getByRole('button',{name : "Submit"}).click()
// 11. Accept the consent/cookie popup if displayed.
await page.getByText("Accept").click()
// 12. Accept any additional confirmation popup if displayed.
// 13. Select any available seat from the seating layout.
page.locator("//span[@id='SL.SILVER|G:19']").click()
// 14. Verify the selected seat information is displayed.
const seat_details = await page.locator(".seat-info").innerText()
console.log(seat_details)
// 15. Verify the total ticket amount is displayed.
// 16. Verify the page title is displayed correctly.
// 17. Click on the Proceed button.
const ticket_price = await page.locator(".grand-amount").innerText()
console.log(ticket_price)
await page.getByText("Proceed").click()

})