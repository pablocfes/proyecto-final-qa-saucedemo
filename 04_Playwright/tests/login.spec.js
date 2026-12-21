const { test, expect } = require('@playwright/test');

const USERS = {
  standard: 'standard_user',
  locked: 'locked_out_user',
};
const PASSWORD = 'secret_sauce';

/**
 * Helper para autenticar un usuario y preparar el estado inicial
 * de los casos que requieren sesión iniciada.
 */
async function loginAs(page, username, password) {
  await page.goto('/');
  await page.getByTestId('username').fill(username);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-button').click();
}

test.describe('SauceDemo - Suite Automatizada (8 casos)', () => {
  test('TC-SD-01 | Validar inicio de sesión exitoso con credenciales válidas', async ({ page }) => {
    await loginAs(page, USERS.standard, PASSWORD);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByTestId('inventory-list')).toBeVisible();
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('TC-SD-02 | Validar rechazo de acceso a usuario bloqueado', async ({ page }) => {
    await loginAs(page, USERS.locked, PASSWORD);

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByTestId('error')).toBeVisible();
    await expect(page.getByTestId('error')).toHaveText(
      'Epic sadface: Sorry, this user has been locked out.'
    );
  });

  test('TC-SD-03 | Validar mensaje de error cuando el campo Username está vacío', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('password').fill(PASSWORD);
    await page.getByTestId('login-button').click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByTestId('error')).toBeVisible();
    await expect(page.getByTestId('error')).toHaveText('Epic sadface: Username is required');
  });

  test('TC-SD-04 | Validar ordenamiento de productos por precio de menor a mayor', async ({ page }) => {
    await loginAs(page, USERS.standard, PASSWORD);
    await expect(page).toHaveURL(/\/inventory\.html$/);

    await page.getByTestId('product-sort-container').selectOption('lohi');

    const names = page.getByTestId('inventory-item-name');
    const prices = page.getByTestId('inventory-item-price');

    await expect(names.first()).toHaveText('Sauce Labs Onesie');
    await expect(prices.first()).toHaveText('$47.99');

    await expect(names.last()).toHaveText('Sauce Labs Fleece Jacket');
    await expect(prices.last()).toHaveText('$7.99');
  });

  test('TC-SD-06 | Validar que se pueden agregar múltiples productos al carrito', async ({ page }) => {
    await loginAs(page, USERS.standard, PASSWORD);

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByTestId('inventory-item')).toHaveCount(2);
    await expect(page.getByTestId('inventory-item-name')).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
    ]);
  });

  test('TC-SD-07 | Validar eliminación de un producto desde el carrito', async ({ page }) => {
    await loginAs(page, USERS.standard, PASSWORD);

    // Precondición: 1 producto en /cart.html
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByTestId('inventory-item')).toHaveCount(1);

    // Acción: eliminar el producto
    await page.getByTestId('remove-sauce-labs-backpack').click();

    await expect(page.getByTestId('inventory-item')).toHaveCount(0);
    await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
  });

  test('TC-SD-08 | Validar error al continuar el checkout con campos obligatorios vacíos', async ({ page }) => {
    await loginAs(page, USERS.standard, PASSWORD);

    // Precondición: 1 producto en /checkout-step-one.html
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('checkout').click();
    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);

    // Acción: intentar continuar con First Name vacío
    await page.getByTestId('continue').click();

    await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
    await expect(page.getByTestId('error')).toBeVisible();
    await expect(page.getByTestId('error')).toHaveText('Error: First Name is required');
  });

  test('TC-SD-09 | Validar flujo completo de compra exitosa (End-to-End)', async ({ page }) => {
    await loginAs(page, USERS.standard, PASSWORD);

    // Precondición: 1 producto en /cart.html
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/\/cart\.html$/);

    // Paso 1: Checkout
    await page.getByTestId('checkout').click();
    await page.getByTestId('firstName').fill('Juan');
    await page.getByTestId('lastName').fill('Gonzalez');
    await page.getByTestId('postalCode').fill('760001');
    await page.getByTestId('continue').click();

    // Paso 2: Confirmación
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await page.getByTestId('finish').click();

    // Resultado esperado
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
    await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
  });
});
