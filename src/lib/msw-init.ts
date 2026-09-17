// Same value on server and client, so it is safe as initial React state.
export const isMockingEnabled = process.env.NEXT_PUBLIC_API_MOCKING === "true";

export async function initMocks(): Promise<void> {
  if (!isMockingEnabled || typeof window === "undefined") {
    return;
  }
  const { worker } = await import("../mocks/browser");
  await worker.start({ onUnhandledRequest: "warn" });
  console.log("[MSW] Mocking enabled");
}
