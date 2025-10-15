import { test, expect } from "@playwright/test";
import { makeUserBody, postUser } from "../../support/api/user";
import { createProduct, makeProductBody } from "../../support/api/product";
import { performLogin } from "../../support/api/helpers";
import { getCarts, createCart, getCartById, deleteCart, cartSchema } from "../../support/api/cart";

test.describe("cart route", () => {
  let authToken: string;

  test.beforeAll(async ({ request }) => {
    const user = makeUserBody();
    await postUser(request, user);
    const { authorization } = await performLogin(
      request,
      user.email,
      user.password
    );
    authToken = authorization;
  });

  test("get created carts", async ({ request }) => {
    const { response, responseJson } = await getCarts(request);
    
    expect(response.status()).toBe(200);
    expect(responseJson).toHaveProperty("quantidade");
    expect(responseJson).toHaveProperty("carrinhos");
    expect(Array.isArray(responseJson.carrinhos)).toBe(true);
  });

  test("create a new cart", async ({ request }) => {
    const body = makeProductBody();
    const { productId } = await createProduct(request, body, authToken);
    const { response, responseJson } = await createCart(request, productId, body.quantidade, authToken);

    expect(response.status()).toBe(201);
    expect(responseJson).toHaveProperty(
      "message",
      "Cadastro realizado com sucesso"
    );
  });

  test("get cart by id and validate schema", async ({ request }) => {
    const body = makeProductBody();
    const { productId } = await createProduct(request, body, authToken);
    const { cartId } = await createCart(request, productId, body.quantidade, authToken);
    const { response, responseJson } = await getCartById(request, cartId, authToken);

    expect(response.status()).toBe(200);

    const { error } = cartSchema.validate(responseJson);
    expect(error).toBeUndefined();
  });

  test("delete a cart", async ({ request }) => {
    const body = makeProductBody();
    const { productId } = await createProduct(request, body, authToken);
    await createCart(request, productId, body.quantidade, authToken);
    const { response, responseJson } = await deleteCart(request, authToken);

    expect(response.status()).toBe(200);
    expect(responseJson).toHaveProperty(
      "message",
      "Registro excluído com sucesso"
    );
  });
}); 
