export class User {
  constructor(page) {
    this.page = page;
  }

  async CreateOrder() {
    await this.page.getByRole("button", { name: "+" }).first().click();
    await this.page.getByRole("button", { name: "Checkout" }).click();
    await expect(this.page.getByText("pending")).toBeVisible();
  }

  async verifyOrderDelivered() {
    await this.page.getByRole("button", { name: "My Orders" }).click();
    await expect(this.page.getByText("delivered")).toBeVisible();
  }
}
