import { APIRequestContext } from "@playwright/test";
import Joi from "joi";

export const cartSchema = Joi.object({
  _id: Joi.string().required(),
  precoTotal: Joi.number().unsafe().required(),
  idUsuario: Joi.string().required(),
  quantidadeTotal: Joi.number().required(),
  produtos: Joi.array()
    .items(
      Joi.object({
        idProduto: Joi.string().required(),
        quantidade: Joi.number().required(),
        precoUnitario: Joi.number().required(),
      })
    )
    .required(),
});

export const getCarts = async (
  request: APIRequestContext
): Promise<{
  response: import("@playwright/test").APIResponse;
  responseJson: any;
}> => {
  const response = await request.get("/carrinhos");
  const responseJson = await response.json();
  return { response, responseJson };
};

export const createCart = async (
  request: APIRequestContext,
  productId: string,
  productQty: number,
  authorization: string
): Promise<{
  response: import("@playwright/test").APIResponse;
  responseJson: any;
  cartId: string;
}> => {
  const response = await request.post("/carrinhos", {
    data: {
      produtos: [{ idProduto: productId, quantidade: productQty }],
    },
    headers: { Authorization: authorization },
  });
  const responseJson = await response.json();
  return { response, responseJson, cartId: responseJson._id };
};

export const getCartById = async (
  request: APIRequestContext,
  cartId: string,
  authorization: string
): Promise<{
  response: import("@playwright/test").APIResponse;
  responseJson: any;
}> => {
  const response = await request.get(`/carrinhos/${cartId}`, {
    headers: { Authorization: authorization },
  });
  const responseJson = await response.json();
  return { response, responseJson };
};

export const deleteCart = async (
  request: APIRequestContext,
  authorization: string
): Promise<{
  response: import("@playwright/test").APIResponse;
  responseJson: any;
}> => {
  const response = await request.delete("/carrinhos/concluir-compra", {
    headers: { Authorization: authorization },
  });
  const responseJson = await response.json();
  return { response, responseJson };
};
