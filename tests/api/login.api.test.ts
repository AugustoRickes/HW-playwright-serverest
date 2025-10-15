import { test, expect } from "@playwright/test";
import { makeUserBody, postUser } from "../../support/api/user";
import { performLogin } from "../../support/api/helpers";

test.describe("login route", () => {
  test("login with valid credentials", async ({ request }) => {
    const user = makeUserBody();
    await postUser(request, user);
    const { response, responseJson } = await performLogin(
      request,
      user.email,
      user.password
    );

    expect(response.status()).toBe(200);
    expect(responseJson).toHaveProperty("message", "Login realizado com sucesso");
    expect(responseJson).toHaveProperty("authorization");
  });

  test("login with invalid email", async ({ request }) => {
    const { response, responseJson } = await performLogin(
      request,
      "invalid-email@qa.com",
      "password"
    );

    expect(response.status()).toBe(401);
    expect(responseJson).toHaveProperty("message", "Email e/ou senha inválidos");
  });

  test("login with invalid password", async ({ request }) => {
    const user = makeUserBody();
    await postUser(request, user);
    const { response, responseJson } = await performLogin(
      request,
      user.email,
      "password"
    );

    expect(response.status()).toBe(401);
    expect(responseJson).toHaveProperty("message", "Email e/ou senha inválidos");
  });
});
