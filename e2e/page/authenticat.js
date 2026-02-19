export class LoginDifferentUser {
  constructor(page) {
    this.page = page;
  }
  async loginAsUser() {
    await this.page.goto("http://localhost:5173/login"); // Update with your login route
    await this.page.locator('input[type="email"]').fill("user@test.com");
    await this.page.locator('input[type="password"]').fill("password123");
    await this.page.getByRole("button", { name: "Sign In" }).click();
  }

  async loginAsCook() {
    await this.page.goto("http://localhost:5173/login"); // Update with your login route
    await this.page.locator('input[type="email"]').fill("chef@test.com");
    await this.page.locator('input[type="text"]').fill("password123");
    await this.page.getByRole("button", { name: "Sign In" }).click();
  }

  async loginAsRider() {
    await this.page.goto("http://localhost:5173/login"); // Update with your login route
    await this.page.locator('input[type="email"]').fill("rider@test.com");
    await this.page.locator('input[type="text"]').fill("password123");
    await this.page.getByRole("button", { name: "Sign In" }).click();
  }

  async logout() {
    await this.page.getByRole("button").filter({ hasText: /^$/ }).click();
  }
}
