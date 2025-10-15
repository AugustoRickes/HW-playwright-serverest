import { APIRequestContext } from "@playwright/test";
import Joi from "joi";
import { faker } from "@faker-js/faker";

export type ProductBody = {
  nome: string;
  preco: number;
  descricao: string;
  quantidade: number;
};

export const makeProductBody = (): ProductBody => ({
  nome: faker.commerce.productName(),
  preco: faker.number.int(),
  descricao: faker.commerce.productDescription(),
  quantidade: faker.number.int({ min: 10 }),
});

export const productSchema = Joi.object({
  nome: Joi.string().required(),
  preco: Joi.number().required(),
  descricao: Joi.string().required(),
  quantidade: Joi.number().required(),
  _id: Joi.string().required(),
});

export const createProduct = async (
  request: APIRequestContext,
  body: ProductBody,
  authorization: string
): Promise<{
  response: import("@playwright/test").APIResponse;
  responseJson: any;
  productId: string;
}> => {
  const response = await request.post("/produtos", {
    data: body,
    headers: { Authorization: authorization },
  });
  const responseJson = await response.json();
  return { response, responseJson, productId: responseJson._id };
};

export const getProductById = async (
  request: APIRequestContext,
  productId: string
): Promise<{
  response: import("@playwright/test").APIResponse;
  responseJson: any;
}> => {
  const response = await request.get(`/produtos/${productId}`);
  const responseJson = await response.json();
  return { response, responseJson };
};

export const updateProduct = async (
  request: APIRequestContext,
  productId: string,
  body: ProductBody,
  authorization: string
): Promise<{
  response: import("@playwright/test").APIResponse;
  responseJson: any;
}> => {
  const response = await request.put(`/produtos/${productId}`, {
    data: body,
    headers: { Authorization: authorization },
  });
  const responseJson = await response.json();
  return { response, responseJson };
};

export const deleteProduct = async (
  request: APIRequestContext,
  productId: string,
  authorization: string
): Promise<{
  response: import("@playwright/test").APIResponse;
  responseJson: any;
}> => {
  const response = await request.delete(`/produtos/${productId}`, {
    headers: { Authorization: authorization },
  });
  const responseJson = await response.json();
  return { response, responseJson };
};
