import test, { expect } from "playwright/test"; 

test('decathalon_buy_shoe',async({page})=>{

// Launch the browser
// Navigate to https://www.decathlon.in/
page.goto("https://www.decathlon.in/")
// Verify the user is navigated to the Decathlon home page
await expect(page).toHaveTitle("Buy Sporting Goods, Sportswear and Equipments | Download App")
// Click on the Search icon on the home page
await page.locator("//div[@class='bg-grey-50 rounded-full']/div/span[1]").click()
// Verify the search input field is enabled
await expect(page.locator("//div[@class='bg-white max-w-max md:w-full p-2']")).toBeVisible()
// Enter the product name as "shoes" in the search field
const product_name = page.locator(".bg-grey-50.rounded-full").first()
await product_name.pressSequentially("shoes")
// Press Enter to search the product
// Capture and print the page title in the console
await product_name.press("Enter");
// Verify the page title is displayed as "Search | shoes"
await expect(page).toHaveTitle(/shoes/);
// Click on the "Running" category filter
await page.getByText("Running (72)").click()
// Click on the "Men" gender filter
await page.locator('span.aisRefinementListLabelText', { hasText: 'Men' }).first().click();
// Click on the shoe size filter "UK 10.5"
await page.getByText("Uk 10.5 - eu 45").click()
// Click on the Sort option
await page.getByText("Most Relevant").first().click()
// Select the sorting option "Price: High to Low"
await page.getByText("Price: High to Low").click()
// Click on the first product from the displayed product list
await page.locator("(//div[@class='swiper-wrapper']/div/div[1])[1]").click()
await page.locator("//div[contains(@title,'Kiprun JF 190 Grip  - Black')]").click()
// Select the shoe size "UK 10.5 - EU 45" on the product detail page
await page.locator("//div[@id='size-select-container']/div[2]").click()
// Click on the "Add to Cart" button
await page.locator("//button[@aria-label='addToCart']").click()
// expect (await page.getByText("Product added to cart")).toHaveText("Product added to cart")
// Click on the Cart option
await page.locator("(//a[@href='/checkout/cart'])[2]").click()
// Fetch the total cart value
// Print the total cart amount in the console
const total_value = await page.locator("(//div[@data-test-id='order-summary-item-container'])[3]").textContent()
console.log(total_value)
}
)