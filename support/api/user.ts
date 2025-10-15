import { APIRequestContext } from "@playwright/test";
import Joi from "joi";
import { faker } from "@faker-js/faker";

export type UserBody = {
  nome: string;
  email: string;
  password: string;
  administrador: string;
};

export const makeUserBody = (): UserBody => ({
  nome: faker.person.firstName(),
  email: faker.internet.email(),
  password: faker.internet.password(),
  administrador: "true",
});

export const userSchema = Joi.object({
  nome: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().required(),
  administrador: Joi.boolean().required(),
  _id: Joi.string().required(),
});

export const postUser = async (
  request: APIRequestContext,
  body: UserBody
): Promise<{
  response: import("@playwright/test").APIResponse;
  responseJson: any;
}> => {
  const response = await request.post("/usuarios", { data: body });
  const responseJson = await response.json();
  return { response, responseJson };
};

export const getUser = async (
  request: APIRequestContext,
  id: string
): Promise<{
  response: import("@playwright/test").APIResponse;
  responseJson: any;
}> => {
  const response = await request.get(`/usuarios/${id}`);
  const responseJson = await response.json();
  return { response, responseJson };
};
