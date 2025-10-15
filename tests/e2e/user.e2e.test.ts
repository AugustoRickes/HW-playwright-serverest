import { test, expect } from "@playwright/test";
import { makeUserData, createUser, userData as defaultUserData } from "../../support/e2e/create-user";

test.describe("Create user tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/cadastrarusuarios");
  });

  test("check required fields", async ({ page }) => {
    await page.click("[data-testid='cadastrar']");
    await page.waitForSelector('text="Nome é obrigatório"');
    await page.waitForSelector('text="Email é obrigatório"');
    await page.waitForSelector('text="Password é obrigatório"');
  });

  test("create user", async ({ page }) => {
    const data = makeUserData();
    await createUser(page, data);
    await page.waitForSelector('text="Cadastro realizado com sucesso"');
    await page.waitForURL("/admin/home");
  });

  test("email already exists", async ({ page }) => {
    const data = makeUserData();
    // 1ª criação deve redirecionar para home
    await createUser(page, data);
    await page.waitForURL("/admin/home");

    // volta para a página de cadastro
    await page.goto("/cadastrarusuarios");

    // 2ª criação com o mesmo email deve falhar (400)
    const respPromise = page.waitForResponse(r => r.url().includes("/usuarios") && r.request().method() === "POST");
    await createUser(page, data);
    const resp = await respPromise;
    expect(resp.status()).toBe(400);
  });
});
