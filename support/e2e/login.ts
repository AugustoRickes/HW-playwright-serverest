import { Page } from "@playwright/test";

export const login = async (
  page: Page,
  credentials: { email: string; password: string }
): Promise<void> => {
  const { email, password } = credentials;
  await page.fill("[data-testid='email']", email);
  await page.fill("[data-testid='senha']", password);
  await page.click("[data-testid='entrar']");
};
