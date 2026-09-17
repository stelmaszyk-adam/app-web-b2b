import { http, HttpResponse } from "msw";
import { venues } from "../fixtures/venues";
import { events } from "../fixtures/events";

const base = `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000"}/api/v1`;

export const venueHandlers = [
  http.get(`${base}/venues`, ({ request }) => {
    const url = new URL(request.url);
    const cursor = url.searchParams.get("cursor");
    const limit = Number(url.searchParams.get("limit") ?? 20);
    const startIdx = cursor ? venues.findIndex((v) => v.id === cursor) + 1 : 0;
    const page = venues.slice(startIdx, startIdx + limit);
    const lastItem = page[page.length - 1];
    return HttpResponse.json({
      data: page,
      meta: {
        nextCursor: page.length === limit ? (lastItem?.id ?? null) : null,
        hasMore: startIdx + limit < venues.length,
        total: venues.length,
      },
    });
  }),

  http.get(`${base}/venues/:id`, ({ params }) => {
    const venue = venues.find((v) => v.id === params.id);
    if (!venue) {
      return HttpResponse.json(
        {
          statusCode: 404,
          error: "NOT_FOUND",
          message: "Venue not found.",
          correlationId: "mock-corr-404",
          details: null,
        },
        { status: 404 }
      );
    }
    return HttpResponse.json({ data: venue });
  }),

  http.patch(`${base}/venues/:id`, async ({ params, request }) => {
    const venue = venues.find((v) => v.id === params.id);
    if (!venue) {
      return HttpResponse.json(
        {
          statusCode: 404,
          error: "NOT_FOUND",
          message: "Venue not found.",
          correlationId: "mock-corr-404",
          details: null,
        },
        { status: 404 }
      );
    }
    const body = (await request.json()) as Record<string, unknown>;
    return HttpResponse.json({ data: { ...venue, ...body, updatedAt: new Date().toISOString() } });
  }),

  http.get(`${base}/venues/:id/events`, ({ params, request }) => {
    const url = new URL(request.url);
    const status = url.searchParams.get("status");
    const venueEvents = events.filter(
      (e) => e.venueId === params.id && (!status || e.status === status)
    );
    return HttpResponse.json({
      data: venueEvents,
      meta: { nextCursor: null, hasMore: false, total: venueEvents.length },
    });
  }),
];
