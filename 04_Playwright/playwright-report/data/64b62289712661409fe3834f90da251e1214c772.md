# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> SauceDemo - Suite Automatizada (8 casos) >> TC-SD-04 | Validar ordenamiento de productos por precio de menor a mayor
- Location: tests/login.spec.js:49:3

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByTestId('inventory-item-price').first()
Expected: "$47.99"
Received: "$7.99"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" getByTestId('inventory-item-price').first() with timeout 5000ms
  - waiting for getByTestId('inventory-item-price').first()
    14 × locator resolved to <div class="inventory_item_price" data-test="inventory-item-price">$7.99</div>
       - unexpected value "$7.99"

```

```yaml
- text: $7.99
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | 
  3   | const USERS = {
  4   |   standard: 'standard_user',
  5   |   locked: 'locked_out_user',
  6   | };
  7   | const PASSWORD = 'secret_sauce';
  8   | 
  9   | /**
  10  |  * Helper para autenticar un usuario y preparar el estado inicial
  11  |  * de los casos que requieren sesión iniciada.
  12  |  */
  13  | async function loginAs(page, username, password) {
  14  |   await page.goto('/');
  15  |   await page.getByTestId('username').fill(username);
  16  |   await page.getByTestId('password').fill(password);
  17  |   await page.getByTestId('login-button').click();
  18  | }
  19  | 
  20  | test.describe('SauceDemo - Suite Automatizada (8 casos)', () => {
  21  |   test('TC-SD-01 | Validar inicio de sesión exitoso con credenciales válidas', async ({ page }) => {
  22  |     await loginAs(page, USERS.standard, PASSWORD);
  23  | 
  24  |     await expect(page).toHaveURL(/\/inventory\.html$/);
  25  |     await expect(page.getByTestId('inventory-list')).toBeVisible();
  26  |     await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  27  |   });
  28  | 
  29  |   test('TC-SD-02 | Validar rechazo de acceso a usuario bloqueado', async ({ page }) => {
  30  |     await loginAs(page, USERS.locked, PASSWORD);
  31  | 
  32  |     await expect(page).toHaveURL('https://www.saucedemo.com/');
  33  |     await expect(page.getByTestId('error')).toBeVisible();
  34  |     await expect(page.getByTestId('error')).toHaveText(
  35  |       'Epic sadface: Sorry, this user has been locked out.'
  36  |     );
  37  |   });
  38  | 
  39  |   test('TC-SD-03 | Validar mensaje de error cuando el campo Username está vacío', async ({ page }) => {
  40  |     await page.goto('/');
  41  |     await page.getByTestId('password').fill(PASSWORD);
  42  |     await page.getByTestId('login-button').click();
  43  | 
  44  |     await expect(page).toHaveURL('https://www.saucedemo.com/');
  45  |     await expect(page.getByTestId('error')).toBeVisible();
  46  |     await expect(page.getByTestId('error')).toHaveText('Epic sadface: Username is required');
  47  |   });
  48  | 
  49  |   test('TC-SD-04 | Validar ordenamiento de productos por precio de menor a mayor', async ({ page }) => {
  50  |     await loginAs(page, USERS.standard, PASSWORD);
  51  |     await expect(page).toHaveURL(/\/inventory\.html$/);
  52  | 
  53  |     await page.getByTestId('product-sort-container').selectOption('lohi');
  54  | 
  55  |     const names = page.getByTestId('inventory-item-name');
  56  |     const prices = page.getByTestId('inventory-item-price');
  57  | 
  58  |     await expect(names.first()).toHaveText('Sauce Labs Onesie');
> 59  |     await expect(prices.first()).toHaveText('$47.99');
      |                                  ^ Error: expect(locator).toHaveText(expected) failed
  60  | 
  61  |     await expect(names.last()).toHaveText('Sauce Labs Fleece Jacket');
  62  |     await expect(prices.last()).toHaveText('$7.99');
  63  |   });
  64  | 
  65  |   test('TC-SD-06 | Validar que se pueden agregar múltiples productos al carrito', async ({ page }) => {
  66  |     await loginAs(page, USERS.standard, PASSWORD);
  67  | 
  68  |     await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  69  |     await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();
  70  | 
  71  |     await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
  72  | 
  73  |     await page.getByTestId('shopping-cart-link').click();
  74  |     await expect(page).toHaveURL(/\/cart\.html$/);
  75  |     await expect(page.getByTestId('inventory-item')).toHaveCount(2);
  76  |     await expect(page.getByTestId('inventory-item-name')).toHaveText([
  77  |       'Sauce Labs Backpack',
  78  |       'Sauce Labs Bike Light',
  79  |     ]);
  80  |   });
  81  | 
  82  |   test('TC-SD-07 | Validar eliminación de un producto desde el carrito', async ({ page }) => {
  83  |     await loginAs(page, USERS.standard, PASSWORD);
  84  | 
  85  |     // Precondición: 1 producto en /cart.html
  86  |     await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  87  |     await page.getByTestId('shopping-cart-link').click();
  88  |     await expect(page).toHaveURL(/\/cart\.html$/);
  89  |     await expect(page.getByTestId('inventory-item')).toHaveCount(1);
  90  | 
  91  |     // Acción: eliminar el producto
  92  |     await page.getByTestId('remove-sauce-labs-backpack').click();
  93  | 
  94  |     await expect(page.getByTestId('inventory-item')).toHaveCount(0);
  95  |     await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
  96  |   });
  97  | 
  98  |   test('TC-SD-08 | Validar error al continuar el checkout con campos obligatorios vacíos', async ({ page }) => {
  99  |     await loginAs(page, USERS.standard, PASSWORD);
  100 | 
  101 |     // Precondición: 1 producto en /checkout-step-one.html
  102 |     await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  103 |     await page.getByTestId('shopping-cart-link').click();
  104 |     await page.getByTestId('checkout').click();
  105 |     await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  106 | 
  107 |     // Acción: intentar continuar con First Name vacío
  108 |     await page.getByTestId('continue').click();
  109 | 
  110 |     await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  111 |     await expect(page.getByTestId('error')).toBeVisible();
  112 |     await expect(page.getByTestId('error')).toHaveText('Error: First Name is required');
  113 |   });
  114 | 
  115 |   test('TC-SD-09 | Validar flujo completo de compra exitosa (End-to-End)', async ({ page }) => {
  116 |     await loginAs(page, USERS.standard, PASSWORD);
  117 | 
  118 |     // Precondición: 1 producto en /cart.html
  119 |     await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  120 |     await page.getByTestId('shopping-cart-link').click();
  121 |     await expect(page).toHaveURL(/\/cart\.html$/);
  122 | 
  123 |     // Paso 1: Checkout
  124 |     await page.getByTestId('checkout').click();
  125 |     await page.getByTestId('firstName').fill('Juan');
  126 |     await page.getByTestId('lastName').fill('Gonzalez');
  127 |     await page.getByTestId('postalCode').fill('760001');
  128 |     await page.getByTestId('continue').click();
  129 | 
  130 |     // Paso 2: Confirmación
  131 |     await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  132 |     await page.getByTestId('finish').click();
  133 | 
  134 |     // Resultado esperado
  135 |     await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  136 |     await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  137 |     await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
  138 |   });
  139 | });
  140 | 
```