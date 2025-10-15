import { test, expect } from "@playwright/test";
import { makeUserBody, postUser, getUser, userSchema } from "../../support/api/user";

test.describe("user route", () => {
  test("get all users", async ({ request }) => {
    const { response, responseJson } = await getUser(request, "");

    expect(response.status()).toBe(200);
    expect(responseJson).toHaveProperty("quantidade");
    expect(responseJson).toHaveProperty("usuarios");
    expect(Array.isArray(responseJson.usuarios)).toBe(true);
  });

  test("create a new user", async ({ request }) => {
    const body = makeUserBody();
    const { response, responseJson } = await postUser(request, body);

    expect(response.status()).toBe(201);
    expect(responseJson).toHaveProperty("message", "Cadastro realizado com sucesso");
    expect(responseJson).toHaveProperty("_id");
  });

  test("email already exists", async ({ request }) => {        
    const sameUser = makeUserBody();
    await postUser(request, sameUser);
    const { response, responseJson } = await postUser(request, sameUser);

    expect(response.status()).toBe(400);
    expect(responseJson).toHaveProperty("message", "Este email já está sendo usado");
  });

  test("get user by id and validate schema", async ({ request }) => {
    const body = makeUserBody();
    const { responseJson } = await postUser(request, body);
    const { response: responseGet, responseJson: responseGetJson } = await getUser(request, responseJson._id);

    expect(responseGet.status()).toBe(200);

    const { error } = userSchema.validate(responseGetJson);
    expect(error).toBeUndefined();
  });

  test("get user by id not found", async ({ request }) => {
    // ID com 16 caracteres alfanuméricos para passar pela validação de formato
    const invalidId = "1234567890abcdef";
    const { response, responseJson } = await getUser(request, invalidId);

    expect(response.status()).toBe(400);
    expect(responseJson).toHaveProperty("message", "Usuário não encontrado");
  });

  test("update user by id with success", async ({ request }) => {
    const original = makeUserBody();
    const { responseJson } = await postUser(request, original);

    const updated = { ...original, nome: "Samska" };

    const responseUpdate = await request.put(`/usuarios/${responseJson._id}`, { data: updated });
    const responseUpdateJson = await responseUpdate.json();

    expect(responseUpdate.status()).toBe(200);
    expect(responseUpdateJson).toHaveProperty("message", "Registro alterado com sucesso");
  });

  test("delete user by id with success", async ({ request }) => {
    const body = makeUserBody();
    const { responseJson } = await postUser(request, body);
    const responseDelete = await request.delete(`/usuarios/${responseJson._id}`);
    const responseDeleteJson = await responseDelete.json();

    expect(responseDelete.status()).toBe(200);
    expect(responseDeleteJson).toHaveProperty("message", "Registro excluído com sucesso");
  });
});
