import { LoginDifferentUser } from "../page/authenticat";
// @ts-check
import { Chef } from "../page/chef";
import { Rider } from "../page/rider";
import { User } from "../page/user";
import { test, expect } from "@playwright/test";

test("testing happy flow", async ({ page }) => {
  const loginPage = new LoginDifferentUser(page);
  const chefPage = new Chef(page);
  const riderPage = new Rider(page);
  const userPage = new User(page);

  await loginPage.loginAsUser();

  // place order
  await userPage.CreateOrder();

  await loginPage.logout();

  await loginPage.loginAsCook();

  await chefPage.prepareOrder();

  // accept order

  await loginPage.logout();

  await loginPage.loginAsRider();

  await riderPage.deliverOrder();
  // deliver order

  await loginPage.logout();

  // verify order delivered
  await loginPage.loginAsUser();
  await userPage.verifyOrderDelivered();
});
