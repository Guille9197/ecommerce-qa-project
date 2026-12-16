
// Import the shared Playwright fixtures with global ad handling.
import { test, expect } from './fixtures.js';

//--------------------------

async function closeAdIfVisible(page) {
  const closeButton = page.getByText('Close', { exact: true });

  try {
    await closeButton.waitFor({
      state: 'visible',
      timeout: 2000
    });

    await closeButton.click();
  } catch (error) {
    // No advertisement is displayed. Continue the test.
  }
}


// TC-AUTO-001: Verify that the AutomationExercise homepage loads successfully.
test('TC-AUTO-001 - AutomationExercise homepage loads successfully', async ({ page }) => {

  // Navigate to the AutomationExercise homepage.
  await page.goto('https://automationexercise.com/');

  // Verify that the page title contains "Automation Exercise".
  await expect(page).toHaveTitle(/Automation Exercise/i);
});


// TC-AUTO-002: Verify that the login page displays all required fields.
test('TC-AUTO-002 - Login page displays required fields', async ({ page }) => {

  // Navigate to the login page.
  await page.goto('https://automationexercise.com/login');

  // Verify that the login section heading is visible.
  await expect(page.getByText('Login to your account')).toBeVisible();

  // Verify that the email address input field is visible.
  await expect(page.getByPlaceholder('Email Address').first()).toBeVisible();

  // Verify that the password input field is visible.
  await expect(page.getByPlaceholder('Password').first()).toBeVisible();

  // Verify that the Login button is visible.
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});


// TC-AUTO-003: Verify that login fails when invalid credentials are provided.
test('TC-AUTO-003 - Login with invalid credentials', async ({ page }) => {

  // Navigate to the login page.
  await page.goto('https://automationexercise.com/login');

  // Enter an invalid email address.
  await page.getByPlaceholder('Email Address').first().fill('invalid.qa@example.com');

  // Enter an incorrect password.
  await page.getByPlaceholder('Password').first().fill('WrongPassword123');

  // Click the Login button to submit the invalid credentials.
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify that the expected error message is displayed.
  await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
});

// TC-AUTO-004: Verify that the signup form displays all required fields.
test('TC-AUTO-004 - Signup form displays required fields', async ({ page }) => {

  // Navigate to the login and signup page.
  await page.goto('https://automationexercise.com/login');

  // Verify that the signup section title is visible.
  await expect(page.getByText('New User Signup!')).toBeVisible();

  // Verify that the Name input field is visible.
  await expect(page.getByPlaceholder('Name')).toBeVisible();

  // Verify that the signup Email Address field is visible.
  // The last matching field belongs to the signup section.
  await expect(page.getByPlaceholder('Email Address').last()).toBeVisible();

  // Verify that the Signup button is visible.
  await expect(page.getByRole('button', { name: 'Signup' })).toBeVisible();
});


// TC-AUTO-005: Verify that a user can proceed to the account information form.
test('TC-AUTO-005 - Signup with valid information', async ({ page }) => {

  // Navigate to the login and signup page.
  await page.goto('https://automationexercise.com/login');

  // Generate a unique email address to avoid duplicate registrations.
  const uniqueEmail = `qa${Date.now()}@example.com`;

  // Enter a valid name in the signup form using its specific selector.
  await page.locator('[data-qa="signup-name"]').fill('QA Automation');

  // Enter the unique email address in the signup email field.
  await page.locator('[data-qa="signup-email"]').fill(uniqueEmail);

  // Click the Signup button to submit the initial registration details.
  await page.locator('[data-qa="signup-button"]').click();

  // Verify that the account information form is displayed.
  await expect(page.getByText('ENTER ACCOUNT INFORMATION')).toBeVisible();

  // Verify that the password field is visible.
  await expect(page.locator('#password')).toBeVisible();
});


 // TC-AUTO-006: Verify that the account information form displays its required fields.
test('TC-AUTO-006 - Account information form displays required fields', async ({ page }) => {

  // Navigate to the login and signup page.
  await page.goto('https://automationexercise.com/login');

  // Generate a unique email address for a new registration.
  const uniqueEmail = `qa${Date.now()}@example.com`;

  // Enter the user's name in the signup form.
  await page.locator('[data-qa="signup-name"]').fill('QA Automation');

  // Enter the unique email address in the signup form.
  await page.locator('[data-qa="signup-email"]').fill(uniqueEmail);

  // Submit the initial signup form.
  await page.locator('[data-qa="signup-button"]').click();

  // Verify that the account information section is displayed.
  await expect(page.getByText('ENTER ACCOUNT INFORMATION')).toBeVisible();

  // Verify that the Name field is visible.
  await expect(page.locator('#name')).toBeVisible();

  // Verify that the Email field is visible.
  await expect(page.locator('#email')).toBeVisible();

  // Verify that the Password field is visible.
  await expect(page.locator('#password')).toBeVisible();

  // Verify that the Date of Birth day selector is visible.
  await expect(page.locator('#days')).toBeVisible();

  // Verify that the Date of Birth month selector is visible.
  await expect(page.locator('#months')).toBeVisible();

  // Verify that the Date of Birth year selector is visible.
  await expect(page.locator('#years')).toBeVisible();
});


// TC-AUTO-007: Verify that account creation requires mandatory information.
test('TC-AUTO-007 - Account creation requires mandatory fields', async ({ page }) => {

  // Navigate to the login and signup page.
  await page.goto('https://automationexercise.com/login');

  // Generate a unique email address for the registration.
  const uniqueEmail = `qa${Date.now()}@example.com`;

  // Enter the signup name and email.
  await page.locator('[data-qa="signup-name"]').fill('QA Automation');
  await page.locator('[data-qa="signup-email"]').fill(uniqueEmail);

  // Submit the initial signup form.
  await page.getByRole('button', { name: 'Signup' }).click();

  // Verify that the account information form is displayed.
  await expect(page.getByText('ENTER ACCOUNT INFORMATION')).toBeVisible();

  // Attempt to create the account without completing the required fields.
  await page.getByRole('button', { name: 'Create Account' }).click();

  // Verify that the required password field is still invalid.
  await expect(page.locator('#password')).toHaveJSProperty(
    'validity.valid',
    false
  );
});


// TC-AUTO-008-1: Verify that signup rejects an invalid email format.
test('TC-AUTO-008-1 - Signup rejects invalid email format', async ({ page }) => {

  // Navigate to the login and signup page.
  await page.goto('https://automationexercise.com/login');

  // Enter a valid name.
  await page.locator('[data-qa="signup-name"]').fill('QA Automation');

  // Enter an invalid email address.
  await page.locator('[data-qa="signup-email"]').fill('invalid-email');

  // Submit the signup form.
  await page.getByRole('button', { name: 'Signup' }).click();

  // Verify that the browser blocks submission due to invalid email format.
  await expect(page.locator('[data-qa="signup-email"]')).toHaveJSProperty(
    'validity.typeMismatch',
    true
  );
});



// TC-AUTO-008: Verify that a user can create an account with valid information.
test('TC-AUTO-008 - Complete signup with valid account information', async ({ page }) => {

  // Navigate to the signup page.
  await page.goto('https://automationexercise.com/login');

  // Generate a unique email address for this registration.
  const uniqueEmail = `qa${Date.now()}@example.com`;

  // Enter the initial signup information.
  await page.locator('[data-qa="signup-name"]').fill('QA Automation');
  await page.locator('[data-qa="signup-email"]').fill(uniqueEmail);
  await page.getByRole('button', { name: 'Signup' }).click();

  // Verify that the account information form is displayed.
  await expect(page.getByText('ENTER ACCOUNT INFORMATION')).toBeVisible();

  // Complete account information.
  await page.locator('#id_gender1').check();
  await page.locator('#password').fill('TestPassword123!');
  await page.locator('#days').selectOption('10');
  await page.locator('#months').selectOption('5');
  await page.locator('#years').selectOption('1997');

  // Complete address information.
  await page.locator('#first_name').fill('QA');
  await page.locator('#last_name').fill('Tester');
  await page.locator('#company').fill('QA Portfolio');
  await page.locator('#address1').fill('123 Test Street');
  await page.locator('#country').selectOption({ label: 'India' });
  await page.locator('#state').fill('Test State');
  await page.locator('#city').fill('Test City');
  await page.locator('#zipcode').fill('12345');
  await page.locator('#mobile_number').fill('1234567890');

  // Wait for the account creation page to load while submitting the form.
  await Promise.all([
    page.waitForURL('**/account_created', { waitUntil: 'domcontentloaded' }),
    page.getByRole('button', { name: 'Create Account' }).click()
  ]);

  // Verify that the account was created successfully.
  await expect(page.getByRole('heading', { name: 'Account Created!' })).toBeVisible();

  // Capture evidence of successful account creation.
  await page.screenshot({
    path: 'test-results/TC-AUTO-008-account-created.png',
    fullPage: true
  });

});







// TC-AUTO-009: Verify that a registered user can delete their account.
test('TC-AUTO-009 - Delete registered account', async ({ page }) => {

  // Navigate to the login and signup page.
  await page.goto('https://automationexercise.com/login', {
    waitUntil: 'domcontentloaded'
  });

  // Close an advertisement if one is visible.
  await closeAdIfVisible(page);

  // Generate a unique email address for this test execution.
  const uniqueEmail = `qa${Date.now()}@example.com`;

  // Enter the initial signup information.
  await page.locator('[data-qa="signup-name"]').fill('QA Automation');
  await page.locator('[data-qa="signup-email"]').fill(uniqueEmail);

  // Submit the signup form.
  await page.getByRole('button', { name: 'Signup' }).click();

  // Complete account information.
  await page.locator('#id_gender1').check();
  await page.locator('#password').fill('TestPassword123!');
  await page.locator('#days').selectOption('10');
  await page.locator('#months').selectOption('5');
  await page.locator('#years').selectOption('1997');

  // Complete address information.
  await page.locator('#first_name').fill('QA');
  await page.locator('#last_name').fill('Tester');
  await page.locator('#address1').fill('123 Test Street');
  await page.locator('#country').selectOption({ label: 'India' });
  await page.locator('#state').fill('Test State');
  await page.locator('#city').fill('Test City');
  await page.locator('#zipcode').fill('12345');
  await page.locator('#mobile_number').fill('1234567890');

  // Submit the account creation form.
  await page.getByRole('button', { name: 'Create Account' }).click();

// Wait for the account creation response.
await page.waitForTimeout(3000);

// Capture the current URL for debugging.
console.log('URL after account creation:', page.url());

// Capture the visible page content.
console.log(
  'Page content after account creation:',
  (await page.locator('body').innerText()).slice(0, 3000)
);

// Capture a screenshot of the current page.
await page.screenshot({
  path: 'test-results/TC-AUTO-009-after-registration.png',
  fullPage: true
});

  // Verify that the account was successfully created.
  await expect(
    page.getByText('ACCOUNT CREATED!', { exact: true })
  ).toBeVisible({ timeout: 15000 });

  // Continue to the homepage.
  await page.getByRole('link', { name: 'Continue' }).click();

  // Verify that the newly registered user is logged in.
  await expect(
    page.getByText(/Logged in as/i)
  ).toBeVisible({ timeout: 15000 });

  // Close an advertisement if one is visible.
  await closeAdIfVisible(page);

  // Click the account deletion link available to the logged-in user.
  await page.getByRole('link', { name: 'Delete Account' }).click();

  // Verify that the account was successfully deleted.
  await expect(
    page.getByText(/ACCOUNT DELETED/i)
  ).toBeVisible({ timeout: 15000 });

});



// TC-AUTO-010: Verify that a logged-in user can log out.
test('TC-AUTO-010 - Logout user', async ({ page }) => {

  // Navigate to the login page.
  await page.goto('https://automationexercise.com/login', {
    waitUntil: 'domcontentloaded'
  });

  // Store the credentials of the existing test account.
  const email = 'qatest2026@example.com';
  const password = 'password';

  // Enter the registered email address.
  await page.locator('[data-qa="login-email"]').fill(email);

  // Enter the account password.
  await page.locator('[data-qa="login-password"]').fill(password);

  // Submit the login form.
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify that the user is successfully logged in.
  await expect(
    page.getByText(/Logged in as/i)
  ).toBeVisible({ timeout: 15000 });

  // Locate the Logout link.
  const logoutLink = page.locator('a[href="/logout"]');

  // Verify that the Logout link is visible.
  await expect(logoutLink).toBeVisible();

  // Click Logout to end the authenticated session.
  await logoutLink.click();

  // Verify that the browser returns to the login page.
  await expect(page).toHaveURL(/\/login/, {
    timeout: 15000
  });

  // Verify that the login email field is visible again.
  await expect(
    page.locator('[data-qa="login-email"]')
  ).toBeVisible();

  // Verify that the login password field is visible again.
  await expect(
    page.locator('[data-qa="login-password"]')
  ).toBeVisible();

});


// TC-AUTO-011: Diagnose product search functionality.
test('TC-AUTO-011 - Search for a product', async ({ page }) => {

  // Navigate to the products page.
  await page.goto('https://automationexercise.com/products');

  // Close an advertisement if one appears.
  await closeAdIfVisible(page);

  // Verify that the products page has loaded.
  await expect(page.locator('#search_product')).toBeVisible();

  // Enter the product name.
  await page.locator('#search_product').fill('Blue Top');

  // Submit the search.
  await page.locator('#submit_search').click();

  // Wait for the page to process the search.
  await page.waitForLoadState('domcontentloaded').catch(() => {});

  // Print the current URL for diagnosis.
  console.log('Current URL:', page.url());

  // Capture a screenshot after the search.
  await page.screenshot({
    path: 'test-results/TC-AUTO-011-search-results.png',
    fullPage: true
  });

  // Print the visible page text for diagnosis.
  console.log(
    'Page content:',
    (await page.locator('body').innerText()).slice(0, 3000)
  );

});



// TC-AUTO-012: Verify that a user can add a product to the cart.
test('TC-AUTO-012 - Add product to cart', async ({ page }) => {

  // Navigate to the products page.
  await page.goto('https://automationexercise.com/products', {
    waitUntil: 'domcontentloaded'
  });

  // Close an advertisement if one appears.
  await closeAdIfVisible(page);

  // Verify that the products page has loaded.
  await expect(page.locator('#search_product')).toBeVisible();

  // Search for the Blue Top product.
  await page.locator('#search_product').fill('Blue Top');

  // Submit the product search.
  await page.locator('#submit_search').click();

  // Verify that the searched product is displayed.
  await expect(
    page.getByText('Blue Top', { exact: true }).first()
  ).toBeVisible();

  // Locate the first product card containing Blue Top.
  const productCard = page.locator('.product-image-wrapper').filter({
    hasText: 'Blue Top'
  }).first();

  // Locate the first Add to cart button inside the product card.
  // The first() method resolves the duplicate locator ambiguity.
  const addToCartButton = productCard.locator('a.add-to-cart').first();

  // Verify that the Add to cart button is visible.
  await expect(addToCartButton).toBeVisible();

  // Click Add to cart.
  await addToCartButton.click();

  // Verify that the confirmation modal appears.
  await expect(
    page.getByText('Added!', { exact: true })
  ).toBeVisible({ timeout: 10000 });

  // Capture a screenshot of the confirmation.
  await page.screenshot({
    path: 'test-results/TC-AUTO-012-add-to-cart.png',
    fullPage: true
  });

});


// TC-AUTO-013: Verify that the product quantity is correctly displayed in the cart.
test('TC-AUTO-013 - Verify product quantity in cart', async ({ page }) => {

  // Navigate to the products page.
  await page.goto('https://automationexercise.com/products', {
    waitUntil: 'domcontentloaded'
  });

  // Close an advertisement if one appears.
  await closeAdIfVisible(page);

  // Verify that the products page has loaded.
  await expect(page.locator('#search_product')).toBeVisible();

  // Search for the Blue Top product.
  await page.locator('#search_product').fill('Blue Top');

  // Submit the product search.
  await page.locator('#submit_search').click();

  // Locate the first product card containing Blue Top.
  const productCard = page.locator('.product-image-wrapper').filter({
    hasText: 'Blue Top'
  }).first();

  // Locate the first Add to cart button in the product card.
  const addToCartButton = productCard.locator('a.add-to-cart').first();

  // Verify that the Add to cart button is visible.
  await expect(addToCartButton).toBeVisible();

  // Add the product to the shopping cart.
  await addToCartButton.click();

  // Verify that the confirmation modal appears.
  await expect(
    page.getByText('Added!', { exact: true })
  ).toBeVisible({ timeout: 10000 });

  // Click View Cart in the confirmation modal.
  await page.getByRole('link', { name: 'View Cart' }).click();

  // Verify that the shopping cart page has loaded.
  await expect(page).toHaveURL(/\/view_cart/);

  // Verify that the Blue Top product appears in the cart.
  await expect(
    page.locator('#product-1')
  ).toBeVisible();

  // Verify that the product quantity is one.
  await expect(
    page.locator('#product-1 .cart_quantity')
  ).toHaveText('1');

  // Capture a screenshot of the shopping cart.
  await page.screenshot({
    path: 'test-results/TC-AUTO-013-product-quantity-in-cart.png',
    fullPage: true
  });

});


// TC-AUTO-014: Verify that a product can be removed from the shopping cart.
test('TC-AUTO-014 - Remove product from cart', async ({ page }) => {

  // Navigate to the products page.
  await page.goto('https://automationexercise.com/products', {
    waitUntil: 'domcontentloaded'
  });

  // Close an advertisement if one appears.
  await closeAdIfVisible(page);

  // Locate the first product card containing Blue Top.
  const productCard = page.locator('.product-image-wrapper').filter({
    hasText: 'Blue Top'
  }).first();

  // Verify that the product is visible.
  await expect(productCard).toBeVisible();

  // Click the Add to cart button inside the product card.
  await productCard.locator('a.add-to-cart').first().click();

  // Wait for the confirmation modal to appear.
  await expect(
    page.getByText('Your product has been added to cart')
  ).toBeVisible();

  // Open the shopping cart from the confirmation modal.
  await page.getByRole('link', { name: 'View Cart' }).click();

  // Verify that the cart page has loaded.
  await expect(page).toHaveURL(/view_cart/);

  // Verify that Blue Top appears in the cart.
  await expect(page.locator('#product-1')).toBeVisible();

  // Remove the product from the cart.
  await page.locator('#product-1 a.cart_quantity_delete').click();

  // Verify that the cart displays its empty state.
  await expect(
    page.getByText(/Cart is empty!/i)
  ).toBeVisible({ timeout: 10000 });

  // Capture a screenshot showing the empty cart.
  await page.screenshot({
    path: 'test-results/TC-AUTO-014-empty-cart.png',
    fullPage: true
  });

});


// TC-AUTO-015: Verify that the cart preserves products after a page refresh.
test('TC-AUTO-015 - Verify cart persistence after page refresh', async ({ page }) => {

  // Navigate to the products page.
  await page.goto('https://automationexercise.com/products', {
    waitUntil: 'domcontentloaded'
  });

  // Close an advertisement if one appears.
  await closeAdIfVisible(page);

  // Locate the first product card containing Blue Top.
  const productCard = page.locator('.product-image-wrapper').filter({
    hasText: 'Blue Top'
  }).first();

  // Verify that Blue Top is visible.
  await expect(productCard).toBeVisible();

  // Add Blue Top to the shopping cart.
  await productCard.locator('a.add-to-cart').first().click();

  // Verify that the product confirmation appears.
  await expect(
    page.getByText('Your product has been added to cart')
  ).toBeVisible();

  // Open the shopping cart.
  await page.getByRole('link', { name: 'View Cart' }).click();

  // Verify that the cart page has loaded.
  await expect(page).toHaveURL(/view_cart/);

  // Verify that Blue Top is present before refreshing.
  await expect(page.locator('#product-1')).toBeVisible();

  // Refresh the shopping cart page.
  await page.reload({ waitUntil: 'domcontentloaded' });

  // Verify that Blue Top remains in the cart after refreshing.
  await expect(page.locator('#product-1')).toBeVisible();

  // Verify that the product quantity remains one.
  await expect(
    page.locator('#product-1 .cart_quantity')
  ).toHaveText('1');

  // Capture a screenshot of the cart after refreshing.
  await page.screenshot({
    path: 'test-results/TC-AUTO-015-cart-persistence.png',
    fullPage: true
  });

});


// TC-AUTO-016: Verify that product details are displayed correctly.
test('TC-AUTO-016 - Verify product details', async ({ page }) => {

  // Navigate to the products page.
  await page.goto('https://automationexercise.com/products', {
    waitUntil: 'domcontentloaded'
  });

  // Close an advertisement if one appears.
  await closeAdIfVisible(page);

  // Locate the Blue Top product card.
  const productCard = page.locator('.product-image-wrapper').filter({
    hasText: 'Blue Top'
  }).first();

  // Verify that the product card is visible.
  await expect(productCard).toBeVisible();

  // Open the Blue Top product details page.
  await productCard.getByRole('link', { name: 'View Product' }).click();

  // Verify that the product details page has loaded.
  await expect(page).toHaveURL(/product_details/);

  // Locate the product information section.
  const productInformation = page.locator('.product-information');

  // Verify that the product information is visible.
  await expect(productInformation).toBeVisible();

  // Verify the product name.
  await expect(productInformation.locator('h2')).toHaveText('Blue Top');

  // Verify the product price.
  await expect(productInformation).toContainText('Rs. 500');

  // Verify that product availability information is displayed.
  await expect(productInformation).toContainText('Availability');

  // Capture a screenshot of the product details.
  await page.screenshot({
    path: 'test-results/TC-AUTO-016-product-details.png',
    fullPage: true
  });

});


// TC-AUTO-017: Verify products page loads without ad interference.
test('TC-AUTO-017 - Verify products page loads', async ({ page }) => {

  // Navigate to the products page.
  await page.goto('https://automationexercise.com/products', {
    waitUntil: 'domcontentloaded'
  });

  // Verify that the product search field is visible.
  await expect(
    page.locator('#search_product')
  ).toBeVisible();

  // Verify that the products list is displayed.
  await expect(
    page.locator('.features_items')
  ).toBeVisible();

  // Capture a screenshot as test evidence.
  await page.screenshot({
    path: 'test-results/TC-AUTO-017-products-page.png',
    fullPage: true
  });

});


// TC-AUTO-018: Verify search behavior when no products match.
test('TC-AUTO-018 - Search for a non-existing product', async ({ page }) => {

  // Navigate to the products page.
  await page.goto('https://automationexercise.com/products', {
    waitUntil: 'domcontentloaded'
  });

  // Verify that the search field is available.
  await expect(page.locator('#search_product')).toBeVisible();

  // Enter a product name that should not exist.
  await page.locator('#search_product').fill('XYZ_NonExisting_Product_98765');

  // Submit the search.
  await page.locator('#submit_search').click();

  // Verify that the search results heading is displayed.
  await expect(
  page.getByText('Searched Products', { exact: true })
  ).toBeVisible();

  // Verify that no product cards are displayed.
  await expect(
    page.locator('.product-image-wrapper')
  ).toHaveCount(0);

  // Capture a screenshot of the empty search results.
  await page.screenshot({
    path: 'test-results/TC-AUTO-018-no-search-results.png',
    fullPage: true
  });

});


// TC-AUTO-019: Verify product filtering by category.
test('TC-AUTO-019 - Filter products by category', async ({ page }) => {

  // Navigate to the products page.
  await page.goto('https://automationexercise.com/products', {
    waitUntil: 'domcontentloaded'
  });

  // Verify that the category sidebar is visible.
  await expect(
    page.locator('.left-sidebar')
  ).toBeVisible();

  // Expand the Women category.
  await page.getByText('Women', { exact: true }).click();

// Select the Dress subcategory under the Women category.
await page.locator('a[href="/category_products/1"]').click();

  // Verify that the page displays the selected category.
  await expect(page).toHaveURL(/category_products\/1/i);

  // Verify that the category products section is visible.
  await expect(
    page.locator('.features_items')
  ).toBeVisible();

  // Verify that at least one product is displayed.
  await expect(
    page.locator('.product-image-wrapper').first()
  ).toBeVisible();

  // Capture a screenshot as test evidence.
  await page.screenshot({
    path: 'test-results/TC-AUTO-019-category-filter.png',
    fullPage: true
  });

});


// TC-AUTO-020: Verify product filtering by brand.
test('TC-AUTO-020 - Filter products by brand', async ({ page }) => {

  // Navigate to the products page.
  await page.goto('https://automationexercise.com/products', {
    waitUntil: 'domcontentloaded'
  });

  // Verify that the brand sidebar is visible.
  await expect(
    page.locator('.brands_products')
  ).toBeVisible();

  // Select the Polo brand.
  await page.locator('a[href="/brand_products/Polo"]').click();

  // Verify that the URL corresponds to the selected brand.
  await expect(page).toHaveURL(/brand_products\/Polo/i);

  // Verify that the brand products heading is displayed.
  await expect(
    page.getByRole('heading', { name: 'Brand - Polo Products' })
  ).toBeVisible();

  // Verify that at least one product is displayed.
  await expect(
    page.locator('.product-image-wrapper').first()
  ).toBeVisible();

  // Capture a screenshot as test evidence.
  await page.screenshot({
    path: 'test-results/TC-AUTO-020-brand-filter.png',
    fullPage: true
  });

});


// TC-AUTO-021: Verify contact us form submission.
test('TC-AUTO-021 - Submit contact us form', async ({ page }) => {

  // Navigate to the Contact Us page.
  await page.goto('https://automationexercise.com/contact_us', {
    waitUntil: 'domcontentloaded'
  });

  // Verify that the contact form heading is visible.
  await expect(
    page.getByRole('heading', { name: 'Get In Touch' })
  ).toBeVisible();

  // Fill in the contact form fields.
  await page.locator('[data-qa="name"]').fill('QA Tester');
  await page.locator('[data-qa="email"]').fill('qatester@example.com');
  await page.locator('[data-qa="subject"]').fill('Website Testing Feedback');
  await page.locator('[data-qa="message"]').fill(
    'This is an automated test of the contact form submission.'
  );

  // Accept the browser dialog displayed after submitting the form.
  page.once('dialog', async (dialog) => {
    await dialog.accept();
  });

  // Submit the contact form.
  await page.locator('[data-qa="submit-button"]').click();

  // Verify that the success confirmation is displayed.
  await expect(
    page.locator('.status.alert-success')
  ).toContainText('Success! Your details have been submitted successfully.');

  // Capture a screenshot as test evidence.
  await page.screenshot({
    path: 'test-results/TC-AUTO-021-contact-form.png',
    fullPage: true
  });

});


// TC-AUTO-022: Verify navigation to the test cases page.
test('TC-AUTO-022 - Navigate to test cases page', async ({ page }) => {

  // Navigate to the Automation Exercise homepage.
  await page.goto('https://automationexercise.com/', {
    waitUntil: 'domcontentloaded'
  });

  // Verify that the homepage is loaded.
  await expect(page).toHaveURL('https://automationexercise.com/');

// Click the first Test Cases link in the navigation menu.
await page.locator('a[href="/test_cases"]').first().click();

  // Verify that the user is redirected to the test cases page.
  await expect(page).toHaveURL(/test_cases/i);

  // Verify that the test cases page heading is visible.
  await expect(
    page.getByRole('heading', { name: 'Test Cases', exact: true })
  ).toBeVisible();

  // Capture a screenshot as test evidence.
  await page.screenshot({
    path: 'test-results/TC-AUTO-022-test-cases-navigation.png',
    fullPage: true
  });

});


