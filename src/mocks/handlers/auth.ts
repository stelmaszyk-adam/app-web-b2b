import { http, HttpResponse } from "msw";
import { authTokens, organizerUser } from "../fixtures/user";

const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";

export const authHandlers = [
  http.post(`${base}/api/v1/auth/register`, async ({ request }) => {
    const body = (await request.json()) as Record<string, unknown>;
    return HttpResponse.json({
      data: {
        user: { ...organizerUser, email: String(body.email ?? organizerUser.email) },
        ...authTokens,
      },
    });
  }),

  http.post(`${base}/api/v1/auth/login`, async ({ request }) => {
    const body = (await request.json()) as Record<string, unknown>;
    const email = String(body.email ?? "");
    if (!email.includes("@")) {
      return HttpResponse.json(
        {
          statusCode: 401,
          error: "INVALID_CREDENTIALS",
          message: "Nieprawidłowy email lub hasło.",
          correlationId: "mock-corr-001",
          details: null,
        },
        { status: 401 }
      );
    }
    return HttpResponse.json({
      data: {
        user: { ...organizerUser, email },
        ...authTokens,
      },
    });
  }),

  http.post(`${base}/api/v1/auth/refresh`, () => {
    return HttpResponse.json({
      data: {
        accessToken: "mock-refreshed-access-token-def456",
        expiresIn: 900,
      },
    });
  }),

  http.post(`${base}/api/v1/auth/logout`, () => {
    return HttpResponse.json({ data: null });
  }),
];
