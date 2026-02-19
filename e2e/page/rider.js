export class Rider {
  constructor(page) {
    this.page = page;
  }

  async deliverOrder() {
    await this.page.getByRole("button", { name: "Confirm Delivery" }).click();
  }
}
