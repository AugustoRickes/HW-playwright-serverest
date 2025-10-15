import { Page } from "@playwright/test";
import { faker } from "@faker-js/faker";

export type UserData = { nome: string; email: string; password: string };

export const makeUserData = (): UserData => ({
  nome: faker.person.firstName(),
  email: faker.internet.email(),
  password: faker.internet.password(),
});

export const userData: UserData = makeUserData();

export const createUser = async (page: Page, data: UserData): Promise<void> => {
  await page.fill("id=nome", data.nome);
  await page.fill("id=email", data.email);
  await page.fill("id=password", data.password);
  await page.click("id=administrador");
  await page.click("[data-testid='cadastrar']");
};
