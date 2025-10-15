import { APIRequestContext } from "@playwright/test";

export const performLogin = async (
  request: APIRequestContext,
  email: string,
  password: string
): Promise<{
  response: import("@playwright/test").APIResponse;
  responseJson: any;
  authorization: string;
}> => {
  const response = await request.post("/login", {
    data: { email, password },
  });
  const responseJson = await response.json();
  return { response, responseJson, authorization: responseJson.authorization };
};
