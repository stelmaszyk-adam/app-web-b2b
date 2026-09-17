import { http, HttpResponse } from "msw";
import { venues } from "../fixtures/venues";
import { events } from "../fixtures/events";

const base = `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000"}/api/v1`;

// Provisional mock-only namespace: no follower-stats/event-views/clicks endpoints
// exist in backend/docs/openapi.json yet. Align these paths once the backend adds
// real analytics routes.
export const analyticsHandlers = [
  http.get(`${base}/venues/:id/analytics/followers`, ({ params }) => {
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
    return HttpResponse.json({
      data: {
        venueId: venue.id,
        followerCount: venue.followerCount,
        newFollowersLast30Days: Math.round(venue.followerCount * 0.05),
      },
    });
  }),

  http.get(`${base}/venues/:id/analytics/events`, ({ params }) => {
    const venueEvents = events.filter((e) => e.venueId === params.id);
    return HttpResponse.json({
      data: venueEvents.map((e) => ({
        eventId: e.id,
        views: e.ticketsSold * 8,
        clicks: e.ticketsSold * 3,
        ticketsSold: e.ticketsSold,
      })),
    });
  }),
];
