const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { crearUsuario } = require('../data/usuarios');

test.describe('Banca | Registro de cliente', () => {
  test('un cliente nuevo se registra y queda con sesión iniciada', async ({ page }) => {
    const registro = new RegisterPage(page);
    const usuario = crearUsuario();

    await registro.goto();
    await registro.registrar(usuario);

    // Validamos desde varios ángulos (instinto de QA manual 😉)
    await expect(registro.title).toHaveText(`Welcome ${usuario.username}`);
    await expect(page.getByText('Your account was created successfully')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible();
  });

  // 🏋️ EJERCICIO 1 (tú): registro con contraseñas que NO coinciden.
  // Pista: crea el usuario, cambia la confirmación y busca el mensaje
  // "Passwords did not match." — ¿qué otra cosa NO debería aparecer?
  test.fixme('muestra error si las contraseñas no coinciden', async ({ page }) => {});
});
