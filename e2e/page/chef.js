export class Chef {
  constructor(page) {
    this.page = page;
  }
  async prepareOrder() {
    await this.page.getByRole("button", { name: "Start Preparation" }).click();
    await this.page.getByRole("button", { name: "Mark as Ready" }).dblclick();
  }
}
