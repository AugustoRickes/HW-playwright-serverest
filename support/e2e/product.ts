import { Page } from "@playwright/test";
import { faker } from "@faker-js/faker";

export const productData: { nome: string; preco: string; descricao: string; quantidade: string } = {
  nome: faker.commerce.productName(),
  preco: faker.number.int().toString(),
  descricao: faker.commerce.productDescription(),
  quantidade: faker.number.int({ min: 10 }).toString(),
};

export const createProduct = async (page: Page, data: typeof productData): Promise<void> => {
  await page.fill("[data-testid='nome']", data.nome);
  await page.fill("[data-testid='preco']", data.preco);
  await page.fill("[data-testid='descricao']", data.descricao);
  await page.fill("[data-testid='quantity']", data.quantidade);
  await page.click("[data-testid='cadastarProdutos']");
};
