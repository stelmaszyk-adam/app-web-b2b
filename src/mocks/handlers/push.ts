import { http, HttpResponse } from "msw";

const base = `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000"}/api/v1`;

interface SentPush {
  id: string;
  venueId: string;
  title: string;
  body: string;
  sentAt: string;
}

const sentPushes: SentPush[] = [];

export const pushHandlers = [
  // Matches VenuesController_sendVenuePush (POST /venues/{id}/push) in openapi.json.
  http.post(`${base}/venues/:id/push`, async ({ params, request }) => {
    const body = (await request.json()) as { title?: string; body?: string };
    sentPushes.unshift({
      id: `push_mock_${Date.now()}`,
      venueId: String(params.id),
      title: body.title ?? "",
      body: body.body ?? "",
      sentAt: new Date().toISOString(),
    });
    return HttpResponse.json({ data: null });
  }),

  // Provisional mock-only path: no "list sent notifications" endpoint exists in
  // backend/docs/openapi.json yet. Align this path once the backend adds one.
  http.get(`${base}/venues/:id/push/sent`, ({ params }) => {
    const venuePushes = sentPushes.filter((p) => p.venueId === params.id);
    return HttpResponse.json({
      data: venuePushes,
      meta: { nextCursor: null, hasMore: false, total: venuePushes.length },
    });
  }),
];
