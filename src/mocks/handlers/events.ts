import { http, HttpResponse } from "msw";
import { events } from "../fixtures/events";

const base = `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000"}/api/v1`;

const notFound = () =>
  HttpResponse.json(
    {
      statusCode: 404,
      error: "NOT_FOUND",
      message: "Event not found.",
      correlationId: "mock-corr-404",
      details: null,
    },
    { status: 404 }
  );

export const eventHandlers = [
  http.get(`${base}/events`, ({ request }) => {
    const url = new URL(request.url);
    const cursor = url.searchParams.get("cursor");
    const limit = Number(url.searchParams.get("limit") ?? 20);
    const startIdx = cursor ? events.findIndex((e) => e.id === cursor) + 1 : 0;
    const page = events.slice(startIdx, startIdx + limit);
    const lastItem = page[page.length - 1];
    return HttpResponse.json({
      data: page,
      meta: {
        nextCursor: page.length === limit ? (lastItem?.id ?? null) : null,
        hasMore: startIdx + limit < events.length,
        total: events.length,
      },
    });
  }),

  http.get(`${base}/events/:id`, ({ params }) => {
    const event = events.find((e) => e.id === params.id);
    if (!event) {
      return notFound();
    }
    return HttpResponse.json({ data: event });
  }),

  http.post(`${base}/events`, async ({ request }) => {
    const body = (await request.json()) as Record<string, unknown>;
    const now = new Date().toISOString();
    const created = {
      ...body,
      id: `evt_mock_${Date.now()}`,
      status: "draft",
      ticketsSold: 0,
      createdAt: now,
      updatedAt: now,
    };
    return HttpResponse.json({ data: created }, { status: 201 });
  }),

  http.patch(`${base}/events/:id`, async ({ params, request }) => {
    const event = events.find((e) => e.id === params.id);
    if (!event) {
      return notFound();
    }
    const body = (await request.json()) as Record<string, unknown>;
    return HttpResponse.json({ data: { ...event, ...body, updatedAt: new Date().toISOString() } });
  }),

  http.delete(`${base}/events/:id`, ({ params }) => {
    const event = events.find((e) => e.id === params.id);
    if (!event) {
      return notFound();
    }
    return HttpResponse.json({ data: null });
  }),
];
