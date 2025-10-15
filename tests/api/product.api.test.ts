import { test, expect } from "@playwright/test";
import { makeUserBody, postUser } from "../../support/api/user";
import { makeProductBody, createProduct, getProductById, updateProduct, deleteProduct, productSchema } from "../../support/api/product";
import { performLogin } from "../../support/api/helpers";

test.describe("product route", () => {
  let authToken: string;

  test.beforeAll(async ({ request }) => {
    const user = makeUserBody();
    await postUser(request, user);
    const { authorization } = await performLogin(request, user.email, user.password);
    authToken = authorization;
  });

  test("get all products", async ({ request }) => {
    const response = await request.get("/produtos");
    const responseJson = await response.json();

    expect(response.status()).toBe(200);
    expect(responseJson).toHaveProperty("quantidade");
    expect(responseJson).toHaveProperty("produtos");
    expect(Array.isArray(responseJson.produtos)).toBe(true);
  });

  test("create a new product", async ({ request }) => {
    const body = makeProductBody();
    const { response, responseJson } = await createProduct(request, body, authToken);

    expect(response.status()).toBe(201);
    expect(responseJson).toHaveProperty("message", "Cadastro realizado com sucesso");
  });

  test("get a product by id and validate schema", async ({ request }) => {
    const body = makeProductBody();
    const { productId } = await createProduct(request, body, authToken);
    const { response, responseJson } = await getProductById(request, productId);

    expect(response.status()).toBe(200);

    const { error } = productSchema.validate(responseJson);
    expect(error).toBeUndefined();
  });

  test("update a product", async ({ request }) => {
    const body = makeProductBody();
    const { productId } = await createProduct(request, body, authToken);
    const updated = { ...body, quantidade: 50 };
    const { response, responseJson } = await updateProduct(request, productId, updated, authToken);

    expect(response.status()).toBe(200);
    expect(responseJson).toHaveProperty("message", "Registro alterado com sucesso");
  });

  test("delete a product", async ({ request }) => {
    const body = makeProductBody();
    const { productId } = await createProduct(request, body, authToken);
    const { response, responseJson } = await deleteProduct(request, productId, authToken);
    
    expect(response.status()).toBe(200);
    expect(responseJson).toHaveProperty("message", "Registro excluído com sucesso");
  });
});
