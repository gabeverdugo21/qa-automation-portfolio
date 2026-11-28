/**
 * Page Object de la página de registro de ParaBank.
 *
 * Nota: los ids de ParaBank tienen punto (customer.firstName).
 * En CSS "#customer.firstName" significaría id="customer" + class="firstName",
 * por eso usamos el selector de atributo [id="customer.firstName"].
 */
class RegisterPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('[id="customer.firstName"]');
    this.lastName = page.locator('[id="customer.lastName"]');
    this.street = page.locator('[id="customer.address.street"]');
    this.city = page.locator('[id="customer.address.city"]');
    this.state = page.locator('[id="customer.address.state"]');
    this.zipCode = page.locator('[id="customer.address.zipCode"]');
    this.phone = page.locator('[id="customer.phoneNumber"]');
    this.ssn = page.locator('[id="customer.ssn"]');
    this.username = page.locator('[id="customer.username"]');
    this.password = page.locator('[id="customer.password"]');
    this.confirm = page.locator('#repeatedPassword');
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.title = page.locator('h1.title');
  }

  async goto() {
    await this.page.goto('register.htm');
  }

  /** @param {ReturnType<import('../data/usuarios').crearUsuario>} u */
  async registrar(u) {
    await this.firstName.fill(u.firstName);
    await this.lastName.fill(u.lastName);
    await this.street.fill(u.street);
    await this.city.fill(u.city);
    await this.state.fill(u.state);
    await this.zipCode.fill(u.zipCode);
    await this.phone.fill(u.phone);
    await this.ssn.fill(u.ssn);
    await this.username.fill(u.username);
    await this.password.fill(u.password);
    await this.confirm.fill(u.password);
    await this.registerButton.click();
  }
}

module.exports = { RegisterPage };
